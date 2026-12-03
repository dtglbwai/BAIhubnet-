import React from 'react';
import { AI_ROADMAP } from '../data/aiRoadmap';
import RoadmapLab from './RoadmapLab';

// Progress is saved in this browser only.
const STORAGE_KEY = 'ai_roadmap_progress_v1';

const AIEngineeringRoadmap: React.FC = () => (
    <RoadmapLab
        title="AI Engineering Roadmap"
        subtitle="18 steps, each with its topics. Work through them in order: every step builds on the ones before it."
        sections={AI_ROADMAP}
        storageKey={STORAGE_KEY}
    />
);

export default AIEngineeringRoadmap;
