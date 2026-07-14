import React, { useState } from 'react';
import { Scissors, Calendar, Clock, Sparkles } from 'lucide-react';

const VisionaryCuts: React.FC = () => {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const services = [
    { name: 'Haircut & Styling', duration: '45 mins', price: '₹400' },
    { name: 'Beard Trim & Grooming', duration: '30 mins', price: '₹250' },
    { name: 'Classic Shave', duration: '20 mins', price: '₹200' },
    { name: 'Hair Color & Treatment', duration: '60 mins', price: '₹800' },
  ];

  return (
    <div className="p-8 space-y-8 bg-slate-50 min-h-screen">
      <header className="flex items-center gap-4">
        <div className="p-4 bg-slate-900 rounded-3xl text-white">
          <Scissors size={32} />
        </div>
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Visionary Cuts</h1>
          <p className="text-slate-500 font-medium">Precision grooming & style management.</p>
        </div>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
          <h2 className="text-2xl font-black text-slate-900">Services</h2>
          {services.map(s => (
            <button 
              key={s.name}
              onClick={() => setSelectedService(s.name)}
              className={`w-full text-left p-6 rounded-2xl border ${selectedService === s.name ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-100 bg-slate-50 hover:bg-slate-100'}`}
            >
              <div className="flex justify-between items-center">
                <span className="font-bold">{s.name}</span>
                <span className="font-mono text-sm">{s.price}</span>
              </div>
              <div className="flex items-center gap-2 mt-2 text-xs opacity-75">
                <Clock size={12} />
                {s.duration}
              </div>
            </button>
          ))}
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
          <h2 className="text-2xl font-black text-slate-900">Booking Simulation</h2>
          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col gap-4">
            <label className="text-sm font-bold text-slate-600">Selected Service</label>
            <div className="text-lg font-black text-slate-900 bg-white p-4 rounded-xl border border-slate-200">
                {selectedService || 'Please select a service'}
            </div>
            <button className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-700">
                <Calendar size={18} />
                Confirm Appointment
            </button>
          </div>
          <div className="flex items-center gap-3 p-4 bg-amber-50 text-amber-800 rounded-2xl border border-amber-100">
            <Sparkles size={24} />
            <p className="text-sm font-medium">Experience visionary grooming with our curated service professionals.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisionaryCuts;
