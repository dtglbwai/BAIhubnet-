import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle, Circle, ChevronDown, ChevronUp, RotateCcw, ArrowRight } from 'lucide-react';
import { AI_ROADMAP, RoadmapSection } from '../data/aiRoadmap';

// Progress is stored per topic, keyed "<step id>.<topic index>", in this browser only.
const STORAGE_KEY = 'ai_roadmap_progress_v1';

type Progress = Record<string, boolean>;

function loadProgress(): Progress {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? (JSON.parse(raw) as Progress) : {};
    } catch {
        return {};
    }
}

const topicKey = (section: RoadmapSection, index: number) => `${section.id}.${index}`;

const sectionDone = (section: RoadmapSection, progress: Progress) =>
    section.topics.filter((_, i) => progress[topicKey(section, i)]).length;

const AIEngineeringRoadmap: React.FC = () => {
    const [progress, setProgress] = useState<Progress>(loadProgress);
    const [openId, setOpenId] = useState<string | null>(null);

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
        } catch {
            // Storage unavailable: progress lasts for this page visit only.
        }
    }, [progress]);

    const totalTopics = useMemo(() => AI_ROADMAP.reduce((n, s) => n + s.topics.length, 0), []);
    const doneTopics = useMemo(
        () => AI_ROADMAP.reduce((n, s) => n + sectionDone(s, progress), 0),
        [progress]
    );
    const percent = totalTopics === 0 ? 0 : Math.round((doneTopics / totalTopics) * 100);

    // The first step that still has an unticked topic is the one to work on next.
    const nextSection = AI_ROADMAP.find(s => sectionDone(s, progress) < s.topics.length) ?? null;

    const toggleTopic = (section: RoadmapSection, index: number) => {
        const key = topicKey(section, index);
        setProgress(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const resetProgress = () => {
        if (window.confirm('Reset all roadmap progress in this browser?')) {
            setProgress({});
        }
    };

    return (
        <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
            <header className="space-y-2">
                <h1 className="text-3xl font-black text-slate-950 tracking-tighter">AI Engineering Roadmap</h1>
                <p className="text-slate-600 font-medium">
                    {AI_ROADMAP.length} steps, from math foundations to shipping AI products. Work through them in order.
                </p>
            </header>

            <section className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
                <div className="flex items-center justify-between gap-4 flex-wrap">
                    <div>
                        <div className="text-xs font-bold uppercase tracking-widest text-slate-500">Overall progress</div>
                        <div className="text-3xl font-black text-slate-950 mt-1">
                            {doneTopics}/{totalTopics} topics <span className="text-indigo-600">({percent}%)</span>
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
                        <div className="text-xl font-bold mt-1">
                            Step {nextSection.id}: {nextSection.title}
                        </div>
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
                    Every topic is ticked. Keep building projects to make the knowledge stick.
                </section>
            )}

            <ol className="space-y-4">
                {AI_ROADMAP.map(section => {
                    const done = sectionDone(section, progress);
                    const total = section.topics.length;
                    const complete = done === total;
                    const isNext = nextSection?.id === section.id;
                    const isOpen = openId === section.id;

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
                                <ul className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-2 pl-14">
                                    {section.topics.map((topic, i) => {
                                        const ticked = !!progress[topicKey(section, i)];
                                        return (
                                            <li key={topic}>
                                                <button
                                                    type="button"
                                                    onClick={() => toggleTopic(section, i)}
                                                    className="flex items-center gap-3 w-full text-left rounded-lg px-3 py-2 hover:bg-slate-50"
                                                    aria-pressed={ticked}
                                                >
                                                    {ticked
                                                        ? <CheckCircle size={18} className="text-emerald-600 shrink-0" />
                                                        : <Circle size={18} className="text-slate-400 shrink-0" />}
                                                    <span className={`text-sm ${ticked ? 'text-slate-500 line-through' : 'text-slate-800'}`}>{topic}</span>
                                                </button>
                                            </li>
                                        );
                                    })}
                                </ul>
                            )}
                        </li>
                    );
                })}
            </ol>
        </div>
    );
};

export default AIEngineeringRoadmap;
