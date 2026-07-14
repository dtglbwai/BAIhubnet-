export const ragEvolution = [
    {
        type: 'Classic RAG',
        theme: 'blue',
        steps: ['Query', 'Embed', 'Vector DB', 'Retrieve Top-K Chunks', 'Prompt + LLM', 'Answer'],
        bestFor: ['FAQ bots', 'Semantic search', 'Single-hop retrieval'],
        strengths: 'fast, low complexity, easy to ship',
        limitations: 'weak on relationships and multi-step reasoning',
        tagline: 'Fast | Simple | Single-hop'
    },
    {
        type: 'GraphRAG',
        theme: 'green',
        steps: ['Query', 'Entity / Relation Extraction', 'Knowledge Graph', 'Traverse Connected Context', 'Summarize Relevant Subgraph', 'LLM', 'Answer'],
        bestFor: ['Entity-rich corpora', 'Relational search', 'Multi-hop questions'],
        strengths: 'relationship-aware, better context linkage, stronger provenance',
        limitations: 'graph construction and maintenance add complexity',
        tagline: 'Relational | Entity-rich | Multi-source'
    },
    {
        type: 'Agentic RAG',
        theme: 'purple',
        steps: ['Query', 'Reasoning Agent / Planner', 'Choose from: Vector DB, Knowledge Graph, Web Search, Tools', 'Synthesize Findings', 'Self-Evaluation / Reflection Loop', 'Final Answer'],
        bestFor: ['Research assistants', 'Complex workflows', 'Dynamic multi-source tasks'],
        strengths: 'adaptive retrieval, tool use, self-correction, deeper reasoning',
        limitations: 'higher latency, more cost, stronger governance needs',
        tagline: 'Adaptive | Stepwise | Self-correcting'
    }
];
