export interface TransportOption {
  mode: 'Metro' | 'Bus' | 'Auto' | 'Taxi' | 'Tram' | 'Train' | 'Ferry';
  minFare: number;
  maxFare: number;
  monthlyPass: number;
}

export interface CityTransportData {
  id: string;
  name: string;
  currency: string;
  transport: TransportOption[];
}

export interface AiResponse {
  tips: string;
}
