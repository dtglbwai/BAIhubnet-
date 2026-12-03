import React from 'react';
import { SYSTEM_DESIGN_ROADMAP } from '../data/systemDesignRoadmap';
import RoadmapLab from './RoadmapLab';

// Progress is saved in this browser only.
const STORAGE_KEY = 'system_design_roadmap_progress_v1';

const SystemDesignRoadmap: React.FC = () => (
    <RoadmapLab
        title="System Design Engineering Roadmap 2027"
        subtitle="21 steps from computer science fundamentals to architecting AI-powered systems. Sub-topics appear under their parent."
        sections={SYSTEM_DESIGN_ROADMAP}
        storageKey={STORAGE_KEY}
    />
);

export default SystemDesignRoadmap;
