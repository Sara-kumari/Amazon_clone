
import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { useGlobalState } from '../context/StateContext';
import { Sparkles, ShoppingCart, Info, Loader2, RefreshCw } from 'lucide-react';
import { Product } from '../types';

export const MagicStudio: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { dispatch } = useGlobalState();

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts: [{ text: `A professional commercial studio shot of: ${prompt}. Pure white background, high-end commercial lighting.` }] },
        config: { imageConfig: { aspectRatio: "1:1" } },
      });

      const part = response.candidates?.[0]?.content?.parts.find(p => p.inlineData);
      if (part?.inlineData) {
        setGeneratedImage(`data:image/png;base64,${part.inlineData.data}`);
      } else {
        throw new Error("No image generated. Try a different prompt.");
      }
    } catch (err: any) {
      setError(err.message || "Generation failed.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleAddToCart = () => {
    if (!generatedImage) return;
    const customProduct: Product = {
      id: Date.now(),
      title: `AI Concept: ${prompt}`,
      price: 199.99,
      description: `Bespoke AI creation for: ${prompt}`,
      category: "AI Creations",
      image: generatedImage,
      rating: { rate: 5.0, count: 1 }
    };
    dispatch({ type: 'ADD_TO_CART', payload: customProduct });
    dispatch({ type: 'ADD_NOTIFICATION', payload: "AI Creation added to your cart!" });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold flex items-center justify-center gap-3"><Sparkles className="text-amazon-yellow" /> Magic Product Studio</h1>
        <p className="text-gray-600 mt-2">Describe anything, and AI will turn it into a custom product.</p>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-xl border flex flex-col md:flex-row gap-10">
        <div className="w-full md:w-1/2 space-y-6">
          <form onSubmit={handleGenerate} className="space-y-4">
            <textarea
              className="w-full h-32 p-4 border-2 rounded-xl focus:border-amazon-yellow outline-none text-lg"
              placeholder="e.g. A neon-style ergonomic gaming mouse..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
            <button
              type="submit"
              disabled={isGenerating || !prompt.trim()}
              className="w-full bg-[#131921] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 disabled:opacity-50"
            >
              {isGenerating ? <Loader2 className="animate-spin" /> : <Sparkles className="text-amazon-yellow" />}
              {isGenerating ? 'Generating...' : 'Create Magic'}
            </button>
          </form>
          <div className="bg-blue-50 p-4 rounded-lg text-xs text-blue-700 flex gap-2">
            <Info className="shrink-0" size={16} /> <span>Gemini AI will generate a unique commercial image based on your prompt.</span>
          </div>
        </div>

        <div className="w-full md:w-1/2 min-h-[400px] border-2 border-dashed rounded-2xl flex items-center justify-center bg-gray-50 relative overflow-hidden group">
          {generatedImage ? (
            <>
              <img src={generatedImage} className="w-full h-full object-contain p-4" alt="AI Generated" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                 <button onClick={handleAddToCart} className="bg-amazon-yellow text-black px-6 py-2 rounded-full font-bold flex items-center gap-2">
                   <ShoppingCart size={18} /> Add to Cart
                 </button>
                 <button onClick={handleGenerate} className="bg-white text-black p-2 rounded-full hover:rotate-180 transition-all duration-500"><RefreshCw size={20} /></button>
              </div>
            </>
          ) : (
            <div className="text-center text-gray-400">
              {isGenerating ? <Loader2 size={40} className="animate-spin mx-auto mb-2" /> : <Sparkles size={40} className="mx-auto mb-2 opacity-20" />}
              <p>{isGenerating ? 'Synthesizing pixels...' : 'Your creation will appear here'}</p>
            </div>
          )}
          {error && <div className="absolute bottom-4 left-4 right-4 bg-red-100 text-red-700 p-2 rounded text-xs">{error}</div>}
        </div>
      </div>
    </div>
  );
};
