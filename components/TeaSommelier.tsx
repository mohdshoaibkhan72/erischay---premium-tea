import React, { useState } from 'react';
import { getTeaRecommendation } from '../services/geminiService';
import { Sparkles, Send, Loader2 } from 'lucide-react';

export const TeaSommelier: React.FC = () => {
  const [input, setInput] = useState('');
  const [recommendation, setRecommendation] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setRecommendation(null);
    try {
      const result = await getTeaRecommendation(input);
      setRecommendation(result);
    } catch (e) {
      setRecommendation("Ah, something went wrong in the tea gardens. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#F5F5F4] p-8 rounded-2xl shadow-sm border border-[#E7E5E4] max-w-2xl mx-auto my-12 text-center">
      <div className="flex justify-center mb-4 text-[#8D7B68]">
        <Sparkles className="w-8 h-8" />
      </div>
      <h3 className="text-2xl font-serif text-[#44403C] mb-2">Ask the Erischay Sommelier</h3>
      <p className="text-[#78716C] mb-6 italic">
        "Tell me how you feel, or what the weather is like outside..."
      </p>

      <div className="relative max-w-md mx-auto">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
          placeholder="e.g., It's raining and I feel lazy..."
          className="w-full px-4 py-3 pr-12 rounded-full border border-[#D6D3D1] bg-white focus:outline-none focus:ring-2 focus:ring-[#8D7B68]/50 text-[#44403C] placeholder:text-[#A8A29E]"
        />
        <button
          onClick={handleAsk}
          disabled={loading}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-[#8D7B68] text-white rounded-full hover:bg-[#706050] transition-colors disabled:opacity-50"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        </button>
      </div>

      {recommendation && (
        <div className="mt-6 fade-in-up">
          <div className="inline-block p-6 bg-white rounded-lg border-l-4 border-[#8D7B68] shadow-sm text-left">
            <p className="text-lg font-serif italic text-[#57534E] leading-relaxed">
              "{recommendation}"
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
