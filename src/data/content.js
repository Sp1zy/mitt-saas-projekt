// ApexDesk Content: short videos for Reels, TikTok and Shorts (page: /content, teaser on the home page).
// Contact: the sample-video form (opens an email, like the quote form) is the main way in,
// WhatsApp is the quick second option, Instagram is a small link (those leads already come from there).
// Videos live in public/content/ (720x1280, made from the Sigh ads in Sigh Business/drafts/ads-2026-12-17).

export const CONTENT_IG = 'getapexdesk';
export const IG_DM = `https://ig.me/m/${CONTENT_IG}`;
export const IG_PROFILE = `https://www.instagram.com/${CONTENT_IG}/`;

// Business WhatsApp (+46 73 336 74 27). wa.me wants the number without "+" and without the leading 0.
export const WHATSAPP_NUMBER = '46733367427';
export const WHATSAPP_LABEL = '+46 73 336 74 27';
export const whatsappLink = (text = "Hi! I'm interested in short videos for my business.") =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export const contentMedia = (name) => `/content/${name}`;

// Before/after: the same Sigh ad (redalert-01). "diy" is a flat render of the same scene and voice:
// no captions, narrator, headlines, camera moves, sound design or end card.
export const BEFORE_AFTER = {
    diy: { video: 'sigh-redalert-01-diy.mp4', poster: 'sigh-redalert-01-diy.jpg' },
    pro: { video: 'sigh-redalert-01.mp4', poster: 'sigh-redalert-01.jpg' },
    diyPoints: [
        'No hook in the first second',
        'No captions, and most people watch on mute',
        'A still frame with nothing to guide the eye',
        'No ending and no call to action',
    ],
    proPoints: [
        'Hook right away: the problem is in the first frame',
        'Word-by-word captions',
        'Camera moves and clear numbers',
        'End card that tells viewers what to do',
    ],
};

export const REELS = [
    { video: 'sigh-redalert-01.mp4', poster: 'sigh-redalert-01.jpg', title: 'Hacked account', meta: 'Sigh · 20 s' },
    { video: 'sigh-night-01.mp4', poster: 'sigh-night-01.jpg', title: 'One night on the server', meta: 'Sigh · 25 s' },
    { video: 'sigh-redalert-02.mp4', poster: 'sigh-redalert-02.jpg', title: 'Three channels, four seconds', meta: 'Sigh · 21 s' },
    { video: 'sigh-night-02.mp4', poster: 'sigh-night-02.jpg', title: '9:04 pm', meta: 'Sigh · 23 s' },
];

// What we actually make (confirmed): animated promo videos, and edits of the client's own clips.
// Not offered: scripts/caption writing as a service, posting/scheduling. Don't promise those in copy.
export const CONTENT_SERVICES = [
    {
        n: 'A',
        title: 'Animated promo videos',
        body: 'No footage? We build the video from scratch: graphics, motion, voiceover, captions and sound. Great for apps, services and offers that are hard to film.',
        tags: ['Graphics and motion', 'Voiceover', 'Captions', 'Sound design'],
    },
    {
        n: 'B',
        title: 'Edits of your own clips',
        body: 'You film on your phone, we turn it into finished posts: the right cuts, pace, captions and music, in the right format for each platform.',
        tags: ['Editing', 'Captions', 'Music', '9:16 for Reels, TikTok, Shorts'],
    },
];

export const CONTENT_COMPARE = [
    ['The first second', 'Built to stop the scroll', 'Whatever happens to come first'],
    ['Captions', 'Word by word, in time with the voice', 'Often none'],
    ['Sound', 'Voice, music and effects mixed', "The phone's microphone"],
    ['Format', 'Ready for Reels, TikTok and Shorts', 'Cropped afterwards'],
    ['Your time', 'You send the material, we do the rest', 'Evenings in an editing app'],
];

// No prices on the site: each package button opens the sample-video form with that package picked.
export const CONTENT_PACKAGES = [
    { name: 'Basic', videos: 4, pitch: 'One video a week. A good way to get started.' },
    { name: 'Plus', videos: 8, pitch: 'Two videos a week. Enough for the algorithm to notice you.', featured: true },
    { name: 'Max', videos: 12, pitch: 'Three videos a week, for when you want to post often.' },
];
export const CONTENT_PACKAGE_FEATURES = [
    'Animated videos or edits of your own clips',
    'Captions and sound',
    'Formatted for Reels, TikTok and Shorts',
];

// Options in the sample-video form's "Interested in" select. packageInterest(pkg) is the value a package card picks.
export const packageInterest = (pkg) => `${pkg.name} (${pkg.videos} videos/month)`;
export const CONTENT_INTERESTS = ['Not sure yet', ...CONTENT_PACKAGES.map(packageInterest), 'A single video or campaign'];

export const CONTENT_FAQS = [
    { q: 'Do I have to film anything myself?', a: 'No. We build animated promo videos from scratch. If you want to be in the videos yourself, film on your phone and send us the clips.' },
    { q: 'How much does it cost?', a: 'It depends on the package and the kind of video. Send the form or a WhatsApp message and you get a fixed price.' },
    { q: 'What is the free sample video?', a: 'Tell us about your business and we make one short video for it, so you can see the style before you decide anything. No payment details, no commitment.' },
    { q: 'Which platforms do you make videos for?', a: 'Instagram Reels, TikTok and YouTube Shorts. Videos are delivered in vertical 9:16 format.' },
    { q: 'Do you build websites too?', a: 'Yes, that is where ApexDesk started. Packages and prices are on the home page.' },
];
