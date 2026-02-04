import React, { useState } from 'react';
import { Sparkles, Loader2, Bot } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

interface AiAssistantProps {
  cityName: string;
}

export const AiAssistant: React.FC<AiAssistantProps> = ({ cityName }) => {
  const [loading, setLoading] = useState(false);
  const [tips, setTips] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchTravelTips = async () => {
    if (!process.env.API_KEY) {
      setError("API Key is missing. Please configure it to use AI features.");
      return;
    }

    setLoading(true);
    setError(null);
    setTips(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Provide 3 short, essential transport tips for a tourist visiting ${cityName}. Focus on saving money, safety, or convenience. Keep it under 100 words.`;
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      setTips(response.text || "No tips available at the moment.");
    } catch (err) {
      console.error(err);
      setError("Failed to fetch AI tips. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-violet-600 to-indigo-700 rounded-xl shadow-lg text-white overflow-hidden mt-8">
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="text-yellow-300" />
            <h2 className="text-xl font-bold">AI Travel Assistant</h2>
          </div>
        </div>

        <p className="text-indigo-100 mb-6">
          Get real-time, personalized transport advice for {cityName} powered by Google Gemini.
        </p>

        {!tips && !loading && (
          <button
            onClick={fetchTravelTips}
            className="flex items-center gap-2 bg-white text-indigo-700 px-5 py-2.5 rounded-lg font-semibold hover:bg-indigo-50 transition-colors shadow-sm"
          >
            <Bot size={20} />
            Ask Gemini about {cityName}
          </button>
        )}

        {loading && (
          <div className="flex items-center gap-3 text-indigo-200 animate-pulse">
            <Loader2 className="animate-spin" />
            <span>Analyzing transport network...</span>
          </div>
        )}

        {tips && (
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-5 border border-white/20">
             <div className="prose prose-invert prose-sm max-w-none">
                <p className="whitespace-pre-line leading-relaxed">{tips}</p>
             </div>
             <button 
               onClick={fetchTravelTips}
               className="mt-4 text-xs text-indigo-200 hover:text-white underline"
             >
               Refresh Tips
             </button>
          </div>
        )}

        {error && (
          <div className="bg-red-500/20 border border-red-500/50 p-4 rounded-lg text-red-100 text-sm">
            {error}
          </div>
        )}
      </div>
    </div>
  );
};
