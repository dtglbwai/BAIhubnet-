import React, { useState } from 'react';

const stackData = {
  Models: [
    { name: 'Gemini 3 Flash', description: 'Frontier intelligence built for speed efficiency' },
    { name: 'Gemini 3 Flash Lite', description: 'Faster intelligence, speed' },
    { name: 'Gemini 3 Pro', description: 'Most advanced reasoning model from Google' },
    { name: 'Gemini', description: 'Deeper thinking model for agent enabled deep research' },
    { name: 'Gemma', description: 'Lightweight open models from DeepMind research' },
  ],
  Video: [
    { name: 'Veo 3.1', description: 'Highest quality video generation from text' },
    { name: 'Flow', description: 'Cinematic clips and scenes storytelling tool' },
    { name: 'Google Vids', description: 'AI powered video creation for work' },
  ],
  Design: [
    { name: 'Stitch', description: 'Turn prompts into complex UI designs' },
    { name: 'Whisk', description: 'Images as prompts to visualize ideas' },
    { name: 'Nanobanana', description: 'Image generation using Gemini reasoning knowledge' },
  ],
  Research: [
    { name: 'NotebookLM', description: 'AI powered research assistant organizing ideas' },
    { name: 'Pomelli', description: 'Generates ideas on brand social campaigns' },
  ],
  'AI Agents': [
    { name: 'Google ADK', description: 'Framework for developing scalable AI agents' },
    { name: 'Google A2A', description: 'Multi-Agent communication protocol irrespective of frameworks' },
    { name: 'FileSearch API', description: 'Use and entire pro-built configurable RAG pipeline simply from an API' },
    { name: 'AI Mode', description: 'Advanced reasoning multimodality for powerful search' },
  ],
  Coding: [
    { name: 'Gemini CLI', description: 'Open source agent access & Gemini models vt your terminal' },
    { name: 'Antigravity', description: 'AI powered IDE with autonomous agents' },
  ],
};

export const AIStack = () => {
  const [explanation, setExplanation] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeTool, setActiveTool] = useState<string | null>(null);

  const handleExplain = async (toolName: string) => {
    setActiveTool(toolName);
    setLoading(true);
    setExplanation(null);
    try {
        const response = await fetch('/api/explain', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ toolName })
        });
        const data = await response.json();
        setExplanation(data.explanation);
    } catch (err) {
        console.error('Explanation error:', err);
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
      <h2 className="text-2xl font-bold mb-6 text-slate-950">Google’s Complete AI Stack</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(stackData).map(([category, tools]) => (
          <div key={category} className="border border-slate-200 rounded-lg p-4 bg-slate-50">
            <h3 className="font-semibold text-lg text-indigo-800 mb-3">{category}</h3>
            <ul className="space-y-3">
              {tools.map((tool) => (
                <li key={tool.name} className="cursor-pointer hover:bg-slate-100 p-2 rounded transition" onClick={() => handleExplain(tool.name)}>
                  <p className="font-medium text-slate-900 text-sm">{tool.name}</p>
                  <p className="text-xs text-slate-600">{tool.description}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      
      {explanation && (
        <div className="mt-8 p-6 bg-indigo-50 border border-indigo-100 rounded-xl">
          <h3 className="text-lg font-semibold text-indigo-900 mb-2">Explanation for {activeTool}</h3>
          <p className="text-indigo-800 whitespace-pre-line">{explanation}</p>
        </div>
      )}
      {loading && (
        <div className="mt-8 p-6 bg-slate-50 border border-slate-200 rounded-xl text-slate-600">
          Generating explanation for {activeTool}...
        </div>
      )}
    </div>
  );
};
