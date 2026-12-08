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
        return <span className="text-xs text-white/40">No public rating</span>;
    }
    const full = Math.round(rating);
    return (
        <span className="inline-flex items-center gap-1 text-xs text-white/50">
            <span className="text-accent">{'★'.repeat(full)}{'☆'.repeat(5 - full)}</span>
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
            className={compact ? '' : 'bg-panel-dark py-24 px-6'}
        >
            <div className="max-w-6xl mx-auto">
                {!compact && (
                    <div className="mb-12">
                        <p className="text-accent text-xs font-bold uppercase tracking-widest mb-4">Sample Run</p>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-ink">
                            5 real shops, instantly given a website
                        </h2>
                        <p className="text-white/50 text-sm sm:text-base max-w-2xl mt-4 leading-relaxed">
                            These are example shops with no site (or just a Facebook/Instagram
                            page). Open the page it built, the message it wrote, and the raw
                            code &mdash; this is exactly what the system hands you for a real
                            shop in your own run.
                        </p>
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-6">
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
                                        ? 'bg-white/10 border-accent'
                                        : 'bg-white/[0.03] border-white/10 hover:border-white/25'
                                }`}
                            >
                                <p className="font-bold text-ink text-sm mb-1">{lead.name}</p>
                                <p className="text-xs text-white/40 mb-1">{lead.address}</p>
                                {lead.phone && (
                                    <p className="text-xs text-white/40 mb-1">{lead.phone}</p>
                                )}
                                <StarRating rating={lead.rating} ratingCount={lead.ratingCount} />
                            </button>
                        ))}
                    </div>

                    {/* Right: interactive preview */}
                    <div className="rounded-2xl border border-white/10 bg-panel-black overflow-hidden flex flex-col">
                        {/* Tabs */}
                        <div className="flex items-center justify-between flex-wrap gap-2 border-b border-white/10 px-4 py-3">
                            <div className="flex items-center gap-1 bg-black/40 rounded-xl p-1">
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
                                <div className="flex items-center gap-1 bg-black/40 rounded-xl p-1">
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
                                <div className="flex justify-center bg-black/40 rounded-xl p-4 overflow-auto">
                                    <iframe
                                        key={selectedIndex}
                                        title={`${selectedLead.name} preview`}
                                        srcDoc={selectedLead.html}
                                        sandbox="allow-scripts"
                                        className={`bg-white rounded-lg border border-white/10 transition-all ${
                                            previewWidth === 'mobile' ? 'w-[375px] h-[667px]' : 'w-full h-[720px]'
                                        }`}
                                    />
                                </div>
                            )}

                            {selectedLead && activeTab === TABS.OUTREACH && (
                                <div className="space-y-4">
                                    <div className="p-6 rounded-xl bg-black/40 border border-white/10 text-white/80 text-sm leading-relaxed whitespace-pre-wrap">
                                        {selectedLead.pitch}
                                    </div>
                                    <button
                                        onClick={() => handleCopy(selectedLead.pitch, 'pitch')}
                                        className="bg-accent hover:bg-accent-dark text-on-accent text-sm font-semibold px-5 py-2.5 rounded-full transition-all"
                                    >
                                        {copied === 'pitch' ? 'Copied!' : 'Copy Message'}
                                    </button>
                                </div>
                            )}

                            {selectedLead && activeTab === TABS.CODE && (
                                <div className="space-y-4">
                                    <pre className="max-h-[600px] overflow-auto p-4 rounded-xl bg-black/40 border border-white/10 text-xs text-white/60 whitespace-pre-wrap break-all">
                                        <code>{selectedLead.html}</code>
                                    </pre>
                                    <div className="flex flex-wrap gap-3">
                                        <button
                                            onClick={() => handleCopy(selectedLead.html, 'code')}
                                            className="bg-accent hover:bg-accent-dark text-on-accent text-sm font-semibold px-5 py-2.5 rounded-full transition-all"
                                        >
                                            {copied === 'code' ? 'Copied!' : 'Copy Code'}
                                        </button>
                                        <button
                                            onClick={() => handleDownload(selectedLead)}
                                            className="border border-white/20 hover:border-white/40 text-white/80 text-sm font-semibold px-5 py-2.5 rounded-full transition-all"
                                        >
                                            Download .html
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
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
                active ? 'bg-accent text-on-accent' : 'text-white/40 hover:text-white/70'
            }`}
        >
            {children}
        </button>
    );
}
