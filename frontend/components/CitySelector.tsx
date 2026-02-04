import React from 'react';
import { MapPin } from 'lucide-react';
import { CityTransportData } from '../types';

interface CitySelectorProps {
  cities: CityTransportData[];
  selectedCityId: string;
  onSelectCity: (id: string) => void;
}

export const CitySelector: React.FC<CitySelectorProps> = ({
  cities,
  selectedCityId,
  onSelectCity,
}) => {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-white p-6 rounded-xl shadow-sm border border-slate-100 mb-8">
      <div className="flex items-center gap-3 w-full sm:w-auto">
        <div className="p-3 bg-blue-50 text-blue-600 rounded-full">
          <MapPin size={24} />
        </div>
        <div className="flex flex-col">
          <label htmlFor="city-select" className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
            Select Destination
          </label>
          <span className="text-xs text-slate-400">Choose a city to view transport costs</span>
        </div>
      </div>

      <div className="relative w-full sm:flex-1">
        <select
          id="city-select"
          value={selectedCityId}
          onChange={(e) => onSelectCity(e.target.value)}
          className="w-full appearance-none bg-slate-50 border border-slate-200 text-slate-900 text-lg rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent block w-full p-4 pr-8 cursor-pointer transition-all hover:bg-slate-100"
        >
          <option value="" disabled>
            -- Choose a City --
          </option>
          {cities.map((city) => (
            <option key={city.id} value={city.id}>
              {city.name}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
          <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
            <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
          </svg>
        </div>
      </div>
    </div>
  );
};
