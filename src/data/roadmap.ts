// Shared shape for step-by-step roadmap labs.
// A topic is either a plain checkable string, or a group whose children are checkable.

export type RoadmapTopic = string | { label: string; children: string[] };

export type RoadmapSection = {
    id: string;
    title: string;
    topics: RoadmapTopic[];
};

// One checkable row. The key is stable and is what gets saved to localStorage.
export type RoadmapItem = {
    key: string;
    label: string;
    group?: string;
};

// Flattens a section into checkable items. Keys are "<section id>.<topic index>"
// for plain topics and "<section id>.<topic index>.<child index>" for group children,
// so progress saved for plain topics stays valid as the roadmap grows.
export function sectionItems(section: RoadmapSection): RoadmapItem[] {
    const items: RoadmapItem[] = [];
    section.topics.forEach((topic, i) => {
        if (typeof topic === 'string') {
            items.push({ key: `${section.id}.${i}`, label: topic });
        } else {
            topic.children.forEach((child, j) => {
                items.push({ key: `${section.id}.${i}.${j}`, label: child, group: topic.label });
            });
        }
    });
    return items;
}
