import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { ICONS } from '../constants';
import Button from './Button';

interface Message {
  role: 'user' | 'model';
  text: string;
  chunks?: any[];
}

const RoadAssistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Bonjour ! Je suis votre assistant de route intelligent. Je peux vous aider à trouver des stations-service, des garages, vérifier le trafic ou trouver des lieux spécifiques au Cameroun. Comment puis-je vous aider ?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      // Get current location
      let location = { latitude: 4.0511, longitude: 9.7679 }; // Default Douala
      try {
        const pos: GeolocationPosition = await new Promise((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject);
        });
        location = {
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude
        };
      } catch (err) {
        console.warn("Location denied, using default");
      }

      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: userMessage,
        config: {
          tools: [{ googleMaps: {} }],
          toolConfig: {
            retrievalConfig: {
                latLng: location
            }
          }
        },
      });

      const text = response.text || "Désolé, je n'ai pas pu trouver cette information.";
      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

      setMessages(prev => [...prev, { role: 'model', text, chunks }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: "Une erreur est survenue lors de la connexion au service de cartographie." }]);
    } finally {
      setIsLoading(false);
    }
  };

  // Adjusted height for better mobile support (using dvh units)
  return (
    <div className="flex flex-col h-[calc(100dvh-130px)] md:h-[calc(100vh-140px)] bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="bg-blue-600 p-4 text-white flex items-center gap-2 flex-shrink-0">
        <ICONS.Map size={24} />
        <div>
          <h2 className="font-bold">Assistant Route IA</h2>
          <p className="text-xs text-blue-100">Propulsé par Google Maps & Gemini</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-4 rounded-2xl ${
              msg.role === 'user' 
                ? 'bg-blue-600 text-white rounded-br-none' 
                : 'bg-white text-gray-800 shadow-sm rounded-bl-none border border-gray-100'
            }`}>
              <div className="markdown-body text-sm whitespace-pre-wrap font-sans break-words">
                {msg.text}
              </div>
              
              {/* Render Google Maps Citations/Links */}
              {msg.chunks && msg.chunks.length > 0 && (
                <div className="mt-3 space-y-2 pt-3 border-t border-gray-100">
                  <p className="text-xs font-semibold text-gray-500">Sources Maps :</p>
                  {msg.chunks.map((chunk, cIdx) => {
                    if (chunk.web?.uri) {
                         return (
                            <a key={cIdx} href={chunk.web.uri} target="_blank" rel="noopener noreferrer" className="block text-xs text-blue-600 hover:underline truncate bg-blue-50 p-2 rounded">
                                <ICONS.MapPin size={12} className="inline mr-1"/> {chunk.web.title || "Lien Maps"}
                            </a>
                        );
                    }
                    return null;
                  })}
                </div>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white p-4 rounded-2xl rounded-bl-none shadow-sm border border-gray-100">
               <div className="flex gap-1">
                 <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                 <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-75"></div>
                 <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></div>
               </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-white border-t flex-shrink-0">
        <form onSubmit={handleSend} className="flex gap-2">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Chercher une station, un garage, info trafic..."
            className="flex-1 bg-gray-100 border-0 rounded-full px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm"
          />
          <button 
            type="submit" 
            disabled={isLoading}
            className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors disabled:opacity-50 flex-shrink-0"
          >
            {isLoading ? <ICONS.Loader size={20} className="animate-spin" /> : <ICONS.Send size={20} />}
          </button>
        </form>
      </div>
    </div>
  );
};

export default RoadAssistant;