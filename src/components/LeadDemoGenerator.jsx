import { useState, useRef } from 'react';
import { SAMPLE_LEADS } from '../data/sampleLeads.js';

// Static showcase: zero API calls, zero ongoing cost. These 5 example
// businesses + sites ship with the app (see src/data/sampleLeads.js).

const TABS = {
    PREVIEW: 'preview',
    OUTREACH: 'outreach',
    CODE: 'code',
};

function slugify(name) {
    return (
        (name || 'business')
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '') || 'business'
    );
}

function StarRating({ rating, ratingCount }) {
    if (!rating) {
        return <span className="text-xs text-slate-500">No public rating</span>;
    }
    const full = Math.round(rating);
    return (
        <span className="inline-flex items-center gap-1 text-xs text-slate-400">
            <span className="text-amber-400">{'★'.repeat(full)}{'☆'.repeat(5 - full)}</span>
            <span>
                {rating.toFixed(1)}
                {ratingCount ? ` (${ratingCount})` : ''}
            </span>
        </span>
    );
}

export function LeadDemoGenerator({ compact = false }) {
    const leads = SAMPLE_LEADS;
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [activeTab, setActiveTab] = useState(TABS.PREVIEW);
    const [previewWidth, setPreviewWidth] = useState('desktop');
    const [copied, setCopied] = useState(null);
    const copyTimeoutRef = useRef(null);

    const selectedLead = leads[selectedIndex] || null;

    function handleCopy(text, key) {
        navigator.clipboard?.writeText(text).then(() => {
            setCopied(key);
            if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
            copyTimeoutRef.current = setTimeout(() => setCopied(null), 2000);
        });
    }

    function handleDownload(lead) {
        const blob = new Blob([lead.html], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${slugify(lead.name)}.html`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
    }

    return (
        <section
            id="lead-finder"
            className={compact ? '' : 'max-w-7xl mx-auto px-6 py-24 border-t border-slate-900'}
        >
            {!compact && (
                <div className="text-center mb-12">
                    <h2 className="text-xs font-semibold uppercase tracking-widest text-violet-400 mb-3">
                        See It In Action
                    </h2>
                    <p className="text-3xl sm:text-4xl font-extrabold text-white">
                        5 Real Local Businesses, Instantly Given a Website
                    </p>
                    <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto mt-4">
                        These are example businesses with no site (or just a Facebook/Instagram
                        page). Browse the AI-generated landing page, the outreach message, and
                        the raw HTML for each one &mdash; this is exactly what the system builds
                        for real local businesses in your area.
                    </p>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6">
                {/* Left sidebar: lead list */}
                <div className="space-y-3">
                    {leads.map((lead, index) => (
                        <button
                            key={`${lead.name}-${index}`}
                            onClick={() => {
                                setSelectedIndex(index);
                                setActiveTab(TABS.PREVIEW);
                            }}
                            className={`w-full text-left p-4 rounded-2xl border transition-all ${
                                index === selectedIndex
                                    ? 'bg-slate-900 border-violet-500 shadow-lg shadow-violet-500/10'
                                    : 'bg-slate-900/40 border-slate-800 hover:border-slate-700'
                            }`}
                        >
                            <p className="font-bold text-white text-sm mb-1">{lead.name}</p>
                            <p className="text-xs text-slate-400 mb-1">{lead.address}</p>
                            {lead.phone && (
                                <p className="text-xs text-slate-400 mb-1">{lead.phone}</p>
                            )}
                            <StarRating rating={lead.rating} ratingCount={lead.ratingCount} />
                        </button>
                    ))}
                </div>

                {/* Right: interactive preview */}
                <div className="rounded-2xl border border-slate-800 bg-slate-900/40 overflow-hidden flex flex-col">
                    {/* Tabs */}
                    <div className="flex items-center justify-between flex-wrap gap-2 border-b border-slate-800 px-4 py-3">
                        <div className="flex items-center gap-1 bg-slate-950 rounded-xl p-1">
                            <TabButton active={activeTab === TABS.PREVIEW} onClick={() => setActiveTab(TABS.PREVIEW)}>
                                Live Site Preview
                            </TabButton>
                            <TabButton active={activeTab === TABS.OUTREACH} onClick={() => setActiveTab(TABS.OUTREACH)}>
                                Outreach Message
                            </TabButton>
                            <TabButton active={activeTab === TABS.CODE} onClick={() => setActiveTab(TABS.CODE)}>
                                HTML Code
                            </TabButton>
                        </div>

                        {activeTab === TABS.PREVIEW && (
                            <div className="flex items-center gap-1 bg-slate-950 rounded-xl p-1">
                                <TabButton active={previewWidth === 'desktop'} onClick={() => setPreviewWidth('desktop')}>
                                    Desktop
                                </TabButton>
                                <TabButton active={previewWidth === 'mobile'} onClick={() => setPreviewWidth('mobile')}>
                                    Mobile
                                </TabButton>
                            </div>
                        )}
                    </div>

                    {/* Tab content */}
                    <div className="p-4 flex-1">
                        {selectedLead && activeTab === TABS.PREVIEW && (
                            <div className="flex justify-center bg-slate-950 rounded-xl p-4 overflow-auto">
                                <iframe
                                    key={selectedIndex}
                                    title={`${selectedLead.name} preview`}
                                    srcDoc={selectedLead.html}
                                    sandbox="allow-scripts"
                                    className={`bg-white rounded-lg border border-slate-800 transition-all ${
                                        previewWidth === 'mobile' ? 'w-[375px] h-[667px]' : 'w-full h-[720px]'
                                    }`}
                                />
                            </div>
                        )}

                        {selectedLead && activeTab === TABS.OUTREACH && (
                            <div className="space-y-4">
                                <div className="p-6 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-sm leading-relaxed whitespace-pre-wrap">
                                    {selectedLead.pitch}
                                </div>
                                <button
                                    onClick={() => handleCopy(selectedLead.pitch, 'pitch')}
                                    className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-all"
                                >
                                    {copied === 'pitch' ? 'Copied!' : 'Copy Message'}
                                </button>
                            </div>
                        )}

                        {selectedLead && activeTab === TABS.CODE && (
                            <div className="space-y-4">
                                <pre className="max-h-[600px] overflow-auto p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 whitespace-pre-wrap break-all">
                                    <code>{selectedLead.html}</code>
                                </pre>
                                <div className="flex flex-wrap gap-3">
                                    <button
                                        onClick={() => handleCopy(selectedLead.html, 'code')}
                                        className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-all"
                                    >
                                        {copied === 'code' ? 'Copied!' : 'Copy Code'}
                                    </button>
                                    <button
                                        onClick={() => handleDownload(selectedLead)}
                                        className="border border-slate-700 hover:border-slate-500 text-slate-200 text-sm font-semibold px-5 py-2.5 rounded-xl transition-all"
                                    >
                                        Download .html
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}

function TabButton({ active, onClick, children }) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                active ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
            }`}
        >
            {children}
        </button>
    );
}
