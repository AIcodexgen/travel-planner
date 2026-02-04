import { CityTransportData } from './types';

export const TRANSPORT_DATA: CityTransportData[] = [
  {
    id: 'tokyo',
    name: 'Tokyo',
    currency: '¥',
    transport: [
      { mode: 'Metro', minFare: 170, maxFare: 320, monthlyPass: 17300 },
      { mode: 'Bus', minFare: 210, maxFare: 210, monthlyPass: 9200 },
      { mode: 'Taxi', minFare: 500, maxFare: 5000, monthlyPass: 0 },
    ],
  },
  {
    id: 'rome',
    name: 'Rome',
    currency: '€',
    transport: [
      { mode: 'Metro', minFare: 1.5, maxFare: 1.5, monthlyPass: 35 },
      { mode: 'Bus', minFare: 1.5, maxFare: 1.5, monthlyPass: 35 },
      { mode: 'Taxi', minFare: 10, maxFare: 50, monthlyPass: 0 },
    ],
  },
  {
    id: 'sydney',
    name: 'Sydney',
    currency: 'A$',
    transport: [
      { mode: 'Metro', minFare: 3.79, maxFare: 7.65, monthlyPass: 200 },
      { mode: 'Bus', minFare: 2.24, maxFare: 4.80, monthlyPass: 160 },
      { mode: 'Ferry', minFare: 6.43, maxFare: 8.04, monthlyPass: 250 },
    ],
  },
  {
    id: 'paris',
    name: 'Paris',
    currency: '€',
    transport: [
      { mode: 'Metro', minFare: 2.10, maxFare: 2.10, monthlyPass: 84.10 },
      { mode: 'Bus', minFare: 2.10, maxFare: 2.10, monthlyPass: 84.10 },
      { mode: 'Tram', minFare: 2.10, maxFare: 2.10, monthlyPass: 84.10 },
    ],
  },
  {
    id: 'delhi',
    name: 'Delhi',
    currency: '₹',
    transport: [
      { mode: 'Metro', minFare: 10, maxFare: 60, monthlyPass: 1200 },
      { mode: 'Bus', minFare: 5, maxFare: 25, monthlyPass: 800 },
      { mode: 'Auto', minFare: 25, maxFare: 200, monthlyPass: 0 },
    ],
  },
  {
    id: 'mumbai',
    name: 'Mumbai',
    currency: '₹',
    transport: [
      { mode: 'Train', minFare: 5, maxFare: 35, monthlyPass: 600 },
      { mode: 'Bus', minFare: 5, maxFare: 20, monthlyPass: 750 },
      { mode: 'Auto', minFare: 23, maxFare: 300, monthlyPass: 0 },
    ],
  },
  {
    id: 'varanasi',
    name: 'Varanasi',
    currency: '₹',
    transport: [
      { mode: 'Auto', minFare: 20, maxFare: 150, monthlyPass: 0 },
      { mode: 'Bus', minFare: 10, maxFare: 30, monthlyPass: 500 },
    ],
  },
  {
    id: 'jaipur',
    name: 'Jaipur',
    currency: '₹',
    transport: [
      { mode: 'Metro', minFare: 6, maxFare: 18, monthlyPass: 600 },
      { mode: 'Bus', minFare: 10, maxFare: 35, monthlyPass: 800 },
      { mode: 'Auto', minFare: 30, maxFare: 200, monthlyPass: 0 },
    ],
  },
  {
    id: 'manali',
    name: 'Manali',
    currency: '₹',
    transport: [
      { mode: 'Bus', minFare: 20, maxFare: 100, monthlyPass: 0 },
      { mode: 'Taxi', minFare: 200, maxFare: 1500, monthlyPass: 0 },
    ],
  },
  {
    id: 'kerala',
    name: 'Kerala (Kochi)',
    currency: '₹',
    transport: [
      { mode: 'Metro', minFare: 10, maxFare: 60, monthlyPass: 1000 },
      { mode: 'Bus', minFare: 10, maxFare: 50, monthlyPass: 600 },
      { mode: 'Auto', minFare: 30, maxFare: 250, monthlyPass: 0 },
    ],
  },
  {
    id: 'goa',
    name: 'Goa',
    currency: '₹',
    transport: [
      { mode: 'Bus', minFare: 10, maxFare: 40, monthlyPass: 0 },
      { mode: 'Taxi', minFare: 300, maxFare: 2000, monthlyPass: 0 },
      { mode: 'Auto', minFare: 100, maxFare: 800, monthlyPass: 0 },
    ],
  },
  {
    id: 'london',
    name: 'London',
    currency: '£',
    transport: [
      { mode: 'Metro', minFare: 2.70, maxFare: 6.70, monthlyPass: 160 },
      { mode: 'Bus', minFare: 1.75, maxFare: 1.75, monthlyPass: 94.90 },
      { mode: 'Train', minFare: 3.50, maxFare: 12.00, monthlyPass: 200 },
    ],
  },
  {
    id: 'berlin',
    name: 'Berlin',
    currency: '€',
    transport: [
      { mode: 'Metro', minFare: 2.20, maxFare: 3.20, monthlyPass: 86 },
      { mode: 'Bus', minFare: 2.20, maxFare: 3.20, monthlyPass: 86 },
      { mode: 'Tram', minFare: 2.20, maxFare: 3.20, monthlyPass: 86 },
    ],
  },
  {
    id: 'madrid',
    name: 'Madrid',
    currency: '€',
    transport: [
      { mode: 'Metro', minFare: 1.50, maxFare: 2.00, monthlyPass: 54.60 },
      { mode: 'Bus', minFare: 1.50, maxFare: 1.50, monthlyPass: 54.60 },
    ],
  },
  {
    id: 'santorini',
    name: 'Santorini',
    currency: '€',
    transport: [
      { mode: 'Bus', minFare: 1.80, maxFare: 2.50, monthlyPass: 0 },
      { mode: 'Taxi', minFare: 15, maxFare: 40, monthlyPass: 0 },
    ],
  },
  {
    id: 'bali',
    name: 'Bali',
    currency: 'Rp',
    transport: [
      { mode: 'Bus', minFare: 4400, maxFare: 4400, monthlyPass: 0 },
      { mode: 'Taxi', minFare: 50000, maxFare: 300000, monthlyPass: 0 },
    ],
  },
  {
    id: 'amsterdam',
    name: 'Amsterdam',
    currency: '€',
    transport: [
      { mode: 'Metro', minFare: 1.08, maxFare: 3.20, monthlyPass: 85 },
      { mode: 'Tram', minFare: 1.08, maxFare: 3.20, monthlyPass: 85 },
      { mode: 'Ferry', minFare: 0, maxFare: 0, monthlyPass: 0 },
    ],
  },
];
