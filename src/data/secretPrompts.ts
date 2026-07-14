export interface SecretPrompt {
    id: string;
    category: 'temporal' | 'semantic' | 'universal';
    command: string;
    description: string;
    tags: string[];
}

export const SECRET_COMMANDS: SecretPrompt[] = [
    {
        id: 'k-01',
        category: 'temporal',
        command: '/temporal --flux 0.9 --density high --vibe cinematic-noir',
        description: 'Engage high-density temporal flux for cinematic noir-style video rendering with deep shadows and rhythmic motion.',
        tags: ['Kling', 'Cinema', 'Lighting']
    },
    {
        id: 'k-02',
        category: 'temporal',
        command: '/manifest --physics fluid-dynamic --gravity -0.5',
        description: 'Simulates zero-gravity fluid dynamics. Best used for abstract data visualizations and ethereal transformations.',
        tags: ['Kling', 'Physics', 'Abstract']
    },
    {
        id: 'g-01',
        category: 'semantic',
        command: '/architect --layer recursive --depth 5 --semantic-web true',
        description: 'Constructs a five-layer recursive presentation structure with inter-card semantic cross-referencing.',
        tags: ['Gamma', 'Structure', 'Logic']
    },
    {
        id: 'g-02',
        category: 'semantic',
        command: '/synthesize --intent commercial-pitch --tone venture-capital',
        description: 'Optimizes content for high-stakes corporate presentations with aggressive positioning and data-heavy visual cards.',
        tags: ['Gamma', 'Business', 'Tone']
    },
    {
        id: 'u-01',
        category: 'universal',
        command: '/fusion --sync kling-gamma --mode immersive',
        description: 'The master bridge command. Synchronizes temporal video themes with structural presentation layouts for a unified vision.',
        tags: ['Universal', 'Sync']
    }
];
