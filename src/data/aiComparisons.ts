export const aiComparisons = {
    models: ['ChatGPT', 'Claude', 'Gemini', 'Grok', 'Perplexity'],
    capabilities: [
        { name: 'Everyday answers', ratings: [true, true, true, true, true] },
        { name: 'Writing', ratings: [true, 'star', true, true, true] },
        { name: 'Coding', ratings: [true, 'star', true, true, true] },
        { name: 'Reasoning', ratings: ['star', true, true, true, true] },
        { name: 'Deep research', ratings: ['star', true, true, true, true] },
        { name: 'Web search', ratings: [true, true, true, true, 'star'] },
        { name: 'Voice chat', ratings: ['star', true, true, true, true] },
        { name: 'Image gen', ratings: ['star', false, true, true, true] },
        { name: 'Video gen', ratings: [true, false, 'star', false, false] },
        { name: 'Live camera', ratings: [true, false, true, false, false] },
        { name: 'Computer use', ratings: ['star', true, true, false, false] },
    ]
};
