import React from 'react';
import { Bus, Train, Car, Ship, CreditCard, Banknote, Calendar } from 'lucide-react';
import { TransportOption } from '../types';

interface TransportCardProps {
  option: TransportOption;
  currency: string;
}

const getIcon = (mode: string) => {
  switch (mode) {
    case 'Metro':
    case 'Train':
    case 'Tram':
      return <Train size={24} />;
    case 'Bus':
      return <Bus size={24} />;
    case 'Ferry':
      return <Ship size={24} />;
    default:
      return <Car size={24} />;
  }
};

const getColor = (mode: string) => {
  switch (mode) {
    case 'Metro':
    case 'Train':
      return 'bg-indigo-50 text-indigo-600 border-indigo-100';
    case 'Bus':
      return 'bg-emerald-50 text-emerald-600 border-emerald-100';
    case 'Auto':
    case 'Taxi':
      return 'bg-amber-50 text-amber-600 border-amber-100';
    default:
      return 'bg-slate-50 text-slate-600 border-slate-100';
  }
};

export const TransportCard: React.FC<TransportCardProps> = ({ option, currency }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-shadow">
      <div className={`p-4 border-b flex items-center gap-3 ${getColor(option.mode)}`}>
        {getIcon(option.mode)}
        <h3 className="font-bold text-lg">{option.mode}</h3>
      </div>
      
      <div className="p-5 grid grid-cols-1 gap-4">
        <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
          <div className="flex items-center gap-3 text-slate-600">
            <Banknote size={18} />
            <span className="text-sm font-medium">Single Fare</span>
          </div>
          <div className="text-slate-900 font-bold">
            {currency}{option.minFare} - {currency}{option.maxFare}
          </div>
        </div>

        <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
          <div className="flex items-center gap-3 text-slate-600">
            <Calendar size={18} />
            <span className="text-sm font-medium">Monthly Pass</span>
          </div>
          <div className="text-slate-900 font-bold">
            {option.monthlyPass > 0 ? `${currency}${option.monthlyPass}` : 'N/A'}
          </div>
        </div>
      </div>
    </div>
  );
};
