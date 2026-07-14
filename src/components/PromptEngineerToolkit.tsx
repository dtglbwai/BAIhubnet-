import React, { useState } from 'react';
import { Target, Search } from 'lucide-react';
import { promptingCodes } from '../data/promptingCodes';

export const PromptEngineerToolkit = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCode, setSelectedCode] = useState(promptingCodes[0]);

  const filteredCodes = promptingCodes.filter(code => 
    code.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    code.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 mt-8">
      <h2 className="text-2xl font-bold mb-6 text-slate-950 flex items-center gap-2">
        <Target className="text-emerald-600" />
        Prompt Engineer Toolkit
      </h2>
      
      <div className="flex gap-4">
        <div className="w-1/3 border-r border-slate-200 pr-4">
          <div className="relative mb-4">
            <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search techniques..."
              className="w-full pl-10 p-2 border border-slate-200 rounded-lg"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="h-96 overflow-y-auto space-y-2">
            {filteredCodes.map(code => (
              <button 
                key={code.id}
                onClick={() => setSelectedCode(code)}
                className={`w-full text-left p-3 rounded-lg transition ${selectedCode.id === code.id ? 'bg-emerald-50 text-emerald-900 font-medium' : 'hover:bg-slate-100 text-slate-700'}`}
              >
                {code.id}. {code.name}
              </button>
            ))}
          </div>
        </div>
        
        <div className="w-2/3 pl-4">
          <h3 className="text-xl font-bold text-slate-900 mb-2">{selectedCode.name}</h3>
          <p className="text-slate-600 mb-4">{selectedCode.description}</p>
          <div className="p-4 bg-slate-900 rounded-lg text-slate-100 font-mono text-sm">
            // Example usage template
            <br />
            [Apply {selectedCode.name}]: ...
          </div>
        </div>
      </div>
    </div>
  );
};
