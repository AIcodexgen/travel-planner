import React, { useState } from 'react';
import { Plane, Info } from 'lucide-react';
import { CitySelector } from './components/CitySelector';
import { TransportCard } from './components/TransportCard';
import { AiAssistant } from './components/AiAssistant';
import { TRANSPORT_DATA } from './data';
import { CityTransportData } from './types';

const App: React.FC = () => {
  const [selectedCityId, setSelectedCityId] = useState<string>('');

  const selectedCity: CityTransportData | undefined = TRANSPORT_DATA.find(
    (c) => c.id === selectedCityId
  );

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-blue-600">
            <Plane className="h-6 w-6" />
            <span className="text-xl font-bold tracking-tight text-slate-900">Travel<span className="text-blue-600">Planner</span></span>
          </div>
          <nav className="hidden sm:flex gap-6 text-sm font-medium text-slate-600">
            <a href="#" className="hover:text-blue-600 transition-colors">Flights</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Hotels</a>
            <a href="#" className="text-blue-600">Transport</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Itinerary</a>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Transport Information</h1>
          <p className="text-slate-500">Compare fares, passes, and modes of transport across global destinations.</p>
        </div>

        <CitySelector 
          cities={TRANSPORT_DATA} 
          selectedCityId={selectedCityId} 
          onSelectCity={setSelectedCityId} 
        />

        {selectedCity ? (
          <div className="animate-fade-in-up">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                Transport in {selectedCity.name}
              </h2>
              <span className="bg-slate-200 text-slate-600 px-3 py-1 rounded-full text-xs font-bold">
                {selectedCity.transport.length} Modes Available
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {selectedCity.transport.map((option, index) => (
                <TransportCard 
                  key={`${selectedCity.id}-${option.mode}-${index}`} 
                  option={option} 
                  currency={selectedCity.currency} 
                />
              ))}
            </div>

            {/* AI Assistant Section */}
            <AiAssistant cityName={selectedCity.name} />

          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-xl border border-dashed border-slate-300">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-50 mb-4 text-slate-300">
              <Info size={32} />
            </div>
            <h3 className="text-lg font-medium text-slate-900">No City Selected</h3>
            <p className="text-slate-500 max-w-sm mx-auto mt-1">
              Please select a destination from the dropdown above to view transport details and pricing.
            </p>
          </div>
        )}
      </main>
      
      <footer className="border-t border-slate-200 bg-white mt-auto">
        <div className="max-w-5xl mx-auto px-4 py-6 text-center text-slate-400 text-sm">
          &copy; {new Date().getFullYear()} Travel Planner Inc. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default App;
