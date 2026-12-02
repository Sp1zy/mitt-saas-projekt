// Vercel serverless function: POST { niche, city }
// 1. Searches Google Places API (New) for businesses matching niche+city.
// 2. Keeps up to 5 with no real website (missing, or only Facebook/Instagram).
// 3. Calls Claude (claude-haiku-5-5) in parallel to generate a demo landing
//    page + a cold outreach pitch for each lead.
// Returns { leads: [{ name, address, phone, rating, ratingCount, website, html, pitch }] }

import Anthropic from '@anthropic-ai/sdk';

const PLACES_SEARCH_URL = 'https://places.googleapis.com/v1/places:searchText';
const FIELD_MASK =
    'places.displayName,places.formattedAddress,places.nationalPhoneNumber,' +
    'places.websiteUri,places.rating,places.userRatingCount';
const MAX_LEADS = 5;
const MODEL = 'claude-haiku-5-5';

function hasNoRealWebsite(websiteUri) {
    if (!websiteUri) return true;
    const lowered = websiteUri.toLowerCase();
    return lowered.includes('facebook.com') || lowered.includes('instagram.com');
}

async function searchPlaces(niche, city, apiKey) {
    const textQuery = `${niche} in ${city}`;
    const response = await fetch(PLACES_SEARCH_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-Goog-Api-Key': apiKey,
            'X-Goog-FieldMask': FIELD_MASK,
        },
        body: JSON.stringify({
            textQuery,
            pageSize: 20,
        }),
    });

    if (!response.ok) {
        const errText = await response.text().catch(() => '');
        throw new Error(`Google Places API error (${response.status}): ${errText}`);
    }

    const data = await response.json();
    return Array.isArray(data.places) ? data.places : [];
}

function extractLeadsWithoutWebsites(places, city) {
    const leads = [];
    for (const place of places) {
        const website = place.websiteUri || '';
        if (!hasNoRealWebsite(website)) continue;

        leads.push({
            name: (place.displayName && place.displayName.text) || 'Local Business',
            address: place.formattedAddress || city,
            phone: place.nationalPhoneNumber || '',
            rating: typeof place.rating === 'number' ? place.rating : null,
            ratingCount: typeof place.userRatingCount === 'number' ? place.userRatingCount : null,
            website,
        });

        if (leads.length >= MAX_LEADS) break;
    }
    return leads;
}

function buildPrompt(lead, niche, city) {
    const ratingLine = lead.rating
        ? `${lead.rating} stars${lead.ratingCount ? ` from ${lead.ratingCount} reviews` : ''}`
        : 'no public rating yet';
    const presence = !lead.website
        ? 'no website at all'
        : lead.website.toLowerCase().includes('facebook.com')
            ? 'only a Facebook page'
            : 'only an Instagram page';

    return `You are generating a sales demo for a web design agency. The target business:
- Name: ${lead.name}
- Niche: ${niche}
- Address / city: ${lead.address}
- Phone: ${lead.phone || 'not listed'}
- Google rating: ${ratingLine}
- Current online presence: ${presence}

Produce ONLY valid JSON (no markdown fences, no commentary) with exactly two keys:
{
  "html": "<!DOCTYPE html>...a COMPLETE, responsive, single-file landing page using Tailwind CSS via the CDN script tag https://cdn.tailwindcss.com. It must be tailored to this exact business: use their real name, city, phone number (as a tel: link) and rating. Include a hero section, a short services/about section relevant to the '${niche}' niche, social proof using the rating, and a clear call-to-action with the phone number. Modern, clean design.",
  "pitch": "A personalized 3-sentence cold SMS/email outreach message to ${lead.name}, mentioning their city and current lack of a proper website, and offering a free custom website demo. Friendly, concise, no hashtags, no emojis, no markdown."
}

Escape the HTML properly as a JSON string value. Respond with raw JSON only.`;
}

function parseLeadJson(text) {
    const trimmed = text.trim();
    // Strip accidental markdown code fences if the model adds them anyway.
    const withoutFences = trimmed.replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
    const start = withoutFences.indexOf('{');
    const end = withoutFences.lastIndexOf('}');
    const jsonSlice = start >= 0 && end >= 0 ? withoutFences.slice(start, end + 1) : withoutFences;
    return JSON.parse(jsonSlice);
}

async function generateForLead(anthropic, lead, niche, city) {
    const message = await anthropic.messages.create({
        model: MODEL,
        max_tokens: 4096,
        messages: [{ role: 'user', content: buildPrompt(lead, niche, city) }],
    });

    const textBlock = message.content.find((block) => block.type === 'text');
    if (!textBlock) {
        throw new Error('Anthropic response had no text content');
    }

    const parsed = parseLeadJson(textBlock.text);
    if (!parsed.html || !parsed.pitch) {
        throw new Error('Anthropic response missing html or pitch');
    }

    return {
        ...lead,
        html: parsed.html,
        pitch: parsed.pitch,
    };
}

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        res.status(405).json({ error: 'Method not allowed. Use POST.' });
        return;
    }

    const { niche, city } = req.body || {};
    if (!niche || !city || typeof niche !== 'string' || typeof city !== 'string') {
        res.status(400).json({ error: 'Request body must include string fields "niche" and "city".' });
        return;
    }

    const placesApiKey = process.env.GOOGLE_PLACES_API_KEY;
    const anthropicApiKey = process.env.ANTHROPIC_API_KEY;
    if (!placesApiKey) {
        res.status(500).json({ error: 'Server misconfiguration: GOOGLE_PLACES_API_KEY is not set.' });
        return;
    }
    if (!anthropicApiKey) {
        res.status(500).json({ error: 'Server misconfiguration: ANTHROPIC_API_KEY is not set.' });
        return;
    }

    try {
        const places = await searchPlaces(niche, city, placesApiKey);
        const candidates = extractLeadsWithoutWebsites(places, city);

        if (candidates.length === 0) {
            res.status(200).json({ leads: [] });
            return;
        }

        const anthropic = new Anthropic({ apiKey: anthropicApiKey });

        const settled = await Promise.allSettled(
            candidates.map((lead) => generateForLead(anthropic, lead, niche, city))
        );

        const leads = [];
        const failures = [];
        settled.forEach((result, index) => {
            if (result.status === 'fulfilled') {
                leads.push(result.value);
            } else {
                failures.push({ name: candidates[index].name, error: String(result.reason) });
            }
        });

        res.status(200).json({ leads, ...(failures.length ? { failures } : {}) });
    } catch (error) {
        console.error('generate.js error:', error);
        res.status(500).json({ error: error.message || 'Unexpected server error.' });
    }
}
