import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle, Circle, ChevronDown, ChevronUp, RotateCcw, ArrowRight } from 'lucide-react';
import { RoadmapSection, RoadmapItem, sectionItems } from '../data/roadmap';

// Generic step-by-step roadmap. Progress is saved per item in this browser only.

type Progress = Record<string, boolean>;

type Props = {
    title: string;
    subtitle: string;
    sections: RoadmapSection[];
    storageKey: string;
};

function loadProgress(storageKey: string): Progress {
    try {
        const raw = localStorage.getItem(storageKey);
        return raw ? (JSON.parse(raw) as Progress) : {};
    } catch {
        return {};
    }
}

const RoadmapLab: React.FC<Props> = ({ title, subtitle, sections, storageKey }) => {
    const [progress, setProgress] = useState<Progress>(() => loadProgress(storageKey));
    const [openId, setOpenId] = useState<string | null>(null);

    useEffect(() => {
        try {
            localStorage.setItem(storageKey, JSON.stringify(progress));
        } catch {
            // Storage unavailable: progress lasts for this page visit only.
        }
    }, [progress, storageKey]);

    const itemsBySection = useMemo(
        () => new Map(sections.map(s => [s.id, sectionItems(s)])),
        [sections]
    );

    const doneIn = (items: RoadmapItem[]) => items.filter(item => progress[item.key]).length;

    const totalItems = useMemo(
        () => sections.reduce((n, s) => n + (itemsBySection.get(s.id)?.length ?? 0), 0),
        [sections, itemsBySection]
    );
    const doneItems = sections.reduce((n, s) => n + doneIn(itemsBySection.get(s.id) ?? []), 0);
    const percent = totalItems === 0 ? 0 : Math.round((doneItems / totalItems) * 100);

    // The first step that still has an unticked item is the one to work on next.
    const nextSection =
        sections.find(s => doneIn(itemsBySection.get(s.id) ?? []) < (itemsBySection.get(s.id)?.length ?? 0)) ?? null;

    const toggleItem = (key: string) => setProgress(prev => ({ ...prev, [key]: !prev[key] }));

    const resetProgress = () => {
        if (window.confirm('Reset all progress for this roadmap in this browser?')) {
            setProgress({});
        }
    };

    return (
        <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
            <header className="space-y-2">
                <h1 className="text-3xl font-black text-slate-950 tracking-tighter">{title}</h1>
                <p className="text-slate-600 font-medium">{subtitle}</p>
            </header>

            <section className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
                <div className="flex items-center justify-between gap-4 flex-wrap">
                    <div>
                        <div className="text-xs font-bold uppercase tracking-widest text-slate-500">Overall progress</div>
                        <div className="text-3xl font-black text-slate-950 mt-1">
                            {doneItems}/{totalItems} topics <span className="text-indigo-600">({percent}%)</span>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={resetProgress}
                        className="flex items-center gap-2 text-xs font-semibold px-3 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100"
                    >
                        <RotateCcw size={14} /> Reset progress
                    </button>
                </div>
                <div className="h-3 w-full rounded-full bg-slate-200 overflow-hidden" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
                    <div className="h-full bg-indigo-600 transition-all" style={{ width: `${percent}%` }} />
                </div>
            </section>

            {nextSection ? (
                <section className="bg-indigo-950 rounded-3xl p-6 text-white flex items-center justify-between gap-4 flex-wrap">
                    <div>
                        <div className="text-xs font-bold uppercase tracking-widest text-indigo-300">Next up</div>
                        <div className="text-xl font-bold mt-1">Step {nextSection.id}: {nextSection.title}</div>
                    </div>
                    <button
                        type="button"
                        onClick={() => setOpenId(nextSection.id)}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white text-indigo-950 font-semibold text-sm"
                    >
                        Open step <ArrowRight size={16} />
                    </button>
                </section>
            ) : (
                <section className="bg-emerald-50 border border-emerald-200 rounded-3xl p-6 text-emerald-800 font-semibold">
                    Every topic is ticked. Build projects to make the knowledge stick.
                </section>
            )}

            <ol className="space-y-4">
                {sections.map(section => {
                    const items = itemsBySection.get(section.id) ?? [];
                    const done = doneIn(items);
                    const total = items.length;
                    const complete = done === total;
                    const isNext = nextSection?.id === section.id;
                    const isOpen = openId === section.id;

                    // Group children under their parent heading, keeping plain topics as-is.
                    const blocks: { heading?: string; items: RoadmapItem[] }[] = [];
                    items.forEach(item => {
                        const last = blocks[blocks.length - 1];
                        if (item.group) {
                            if (last && last.heading === item.group) last.items.push(item);
                            else blocks.push({ heading: item.group, items: [item] });
                        } else {
                            blocks.push({ items: [item] });
                        }
                    });

                    return (
                        <li
                            key={section.id}
                            className={`bg-white rounded-2xl border p-5 ${isNext ? 'border-indigo-500 shadow-sm' : 'border-slate-200'}`}
                        >
                            <button
                                type="button"
                                onClick={() => setOpenId(isOpen ? null : section.id)}
                                className="flex items-center gap-4 w-full text-left"
                                aria-expanded={isOpen}
                            >
                                <span className={`flex h-10 w-10 items-center justify-center rounded-full font-bold text-sm shrink-0 ${complete ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-700'}`}>
                                    {complete ? <CheckCircle size={18} /> : section.id}
                                </span>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 flex-wrap">
                                        <span className="font-bold text-slate-950">Step {section.id}: {section.title}</span>
                                        {isNext && (
                                            <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-indigo-100 text-indigo-700">Next</span>
                                        )}
                                    </div>
                                    <div className="text-xs text-slate-500 mt-1">{done}/{total} topics done</div>
                                </div>
                                {isOpen ? <ChevronUp size={18} className="text-slate-400" /> : <ChevronDown size={18} className="text-slate-400" />}
                            </button>

                            {isOpen && (
                                <div className="mt-4 pl-14 space-y-3">
                                    {blocks.map((block, bi) => (
                                        <div key={`${section.id}-b${bi}`}>
                                            {block.heading && (
                                                <div className="text-xs font-bold uppercase tracking-widest text-slate-500 px-3 pt-2">{block.heading}</div>
                                            )}
                                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                                {block.items.map(item => {
                                                    const ticked = !!progress[item.key];
                                                    return (
                                                        <li key={item.key}>
                                                            <button
                                                                type="button"
                                                                onClick={() => toggleItem(item.key)}
                                                                className="flex items-center gap-3 w-full text-left rounded-lg px-3 py-2 hover:bg-slate-50"
                                                                aria-pressed={ticked}
                                                            >
                                                                {ticked
                                                                    ? <CheckCircle size={18} className="text-emerald-600 shrink-0" />
                                                                    : <Circle size={18} className="text-slate-400 shrink-0" />}
                                                                <span className={`text-sm ${ticked ? 'text-slate-500 line-through' : 'text-slate-800'}`}>{item.label}</span>
                                                            </button>
                                                        </li>
                                                    );
                                                })}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </li>
                    );
                })}
            </ol>
        </div>
    );
};

export default RoadmapLab;
