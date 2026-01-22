import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { ICONS } from '../constants';
import Button from './Button';

const VideoStudio: React.FC = () => {
  const [hasKey, setHasKey] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('Animate this scene naturally');
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [isGenerating, setIsGenerating] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string | null>(null);

  useEffect(() => {
    checkKey();
  }, []);

  const checkKey = async () => {
    const win = window as any;
    if (win.aistudio) {
      const selected = await win.aistudio.hasSelectedApiKey();
      setHasKey(selected);
    }
  };

  const handleSelectKey = async () => {
    const win = window as any;
    if (win.aistudio) {
      await win.aistudio.openSelectKey();
      // Assume success after dialog interaction as per instructions
      setHasKey(true);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setGeneratedVideoUrl(null); // Reset previous result
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!selectedImage) return;

    setIsGenerating(true);
    setGeneratedVideoUrl(null);
    setStatusMessage('Initialisation de Veo...');

    try {
      // Re-initialize to ensure we use the selected key
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const base64Data = selectedImage.split(',')[1];
      const mimeType = selectedImage.substring(selectedImage.indexOf(':') + 1, selectedImage.indexOf(';'));

      setStatusMessage('Génération de la vidéo en cours (cela peut prendre quelques minutes)...');

      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt,
        image: {
          imageBytes: base64Data,
          mimeType: mimeType,
        },
        config: {
          numberOfVideos: 1,
          resolution: '720p', // Veo fast preview uses 720p typically, checking spec
          aspectRatio: aspectRatio
        }
      });

      // Polling loop
      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 5000)); // Poll every 5s
        setStatusMessage('Traitement en cours... Veuillez patienter.');
        operation = await ai.operations.getVideosOperation({operation: operation});
      }

      if (operation.response?.generatedVideos?.[0]?.video?.uri) {
        const downloadLink = operation.response.generatedVideos[0].video.uri;
        // The instructions say to append the key manually for the fetch, 
        // but typically we can just set this as the src if the browser can handle it.
        // However, standard `fetch` with key pattern:
        const videoUrl = `${downloadLink}&key=${process.env.API_KEY}`;
        setGeneratedVideoUrl(videoUrl);
        setStatusMessage('Vidéo générée avec succès !');
      } else {
        throw new Error('Aucune vidéo générée dans la réponse.');
      }

    } catch (error: any) {
      console.error(error);
      if (error.message?.includes('Requested entity was not found')) {
        setHasKey(false);
        setStatusMessage("Erreur de clé API. Veuillez resélectionner votre clé.");
      } else {
        setStatusMessage(`Erreur: ${error.message || 'Une erreur inconnue est survenue'}`);
      }
    } finally {
      setIsGenerating(false);
    }
  };

  if (!hasKey) {
    return (
      <div className="flex flex-col items-center justify-center h-[calc(100vh-140px)] bg-white rounded-xl p-8 text-center shadow-sm">
        <div className="bg-blue-100 p-4 rounded-full mb-4">
          <ICONS.Video size={48} className="text-blue-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Studio Vidéo Veo</h2>
        <p className="text-gray-500 max-w-md mb-8">
          Pour générer des vidéos avec l'IA Veo, vous devez utiliser votre propre clé API Google Cloud (projet payant).
        </p>
        <Button onClick={handleSelectKey} size="lg">
          Sélectionner une clé API
        </Button>
        <a 
          href="https://ai.google.dev/gemini-api/docs/billing" 
          target="_blank" 
          rel="noreferrer"
          className="mt-4 text-sm text-blue-600 hover:underline"
        >
          En savoir plus sur la facturation
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto pb-20 md:pb-0">
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-6 border-b">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <ICONS.Video className="text-blue-600" /> Studio Vidéo
          </h2>
          <p className="text-sm text-gray-500 mt-1">Donnez vie à vos photos de route avec Veo</p>
        </div>

        <div className="p-6 space-y-6">
          {/* Upload Section */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">1. Choisissez une photo</label>
            {!selectedImage ? (
              <label className="border-2 border-dashed border-gray-300 rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors h-64">
                <ICONS.ImageIcon className="text-gray-400 mb-3" size={48} />
                <span className="text-gray-600 font-medium">Cliquez pour télécharger</span>
                <span className="text-xs text-gray-400 mt-1">JPG, PNG</span>
                <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
              </label>
            ) : (
              <div className="relative rounded-xl overflow-hidden bg-black h-64 flex items-center justify-center group">
                <img src={selectedImage} alt="Source" className="max-h-full max-w-full object-contain" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button 
                    onClick={() => { setSelectedImage(null); setGeneratedVideoUrl(null); }}
                    className="bg-white text-red-600 px-4 py-2 rounded-lg font-medium"
                  >
                    Changer l'image
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Controls */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div>
               <label className="block text-sm font-medium text-gray-700 mb-2">2. Prompt (Description)</label>
               <input 
                 type="text" 
                 value={prompt}
                 onChange={(e) => setPrompt(e.target.value)}
                 className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                 placeholder="Ex: Une route animée avec des voitures..."
               />
             </div>
             <div>
               <label className="block text-sm font-medium text-gray-700 mb-2">3. Format</label>
               <div className="flex gap-2">
                 <button 
                   onClick={() => setAspectRatio('16:9')}
                   className={`flex-1 py-2 px-3 rounded-lg border text-sm font-medium transition-colors ${
                     aspectRatio === '16:9' ? 'bg-blue-50 border-blue-500 text-blue-700' : 'border-gray-300 hover:bg-gray-50'
                   }`}
                 >
                   Paysage (16:9)
                 </button>
                 <button 
                   onClick={() => setAspectRatio('9:16')}
                   className={`flex-1 py-2 px-3 rounded-lg border text-sm font-medium transition-colors ${
                     aspectRatio === '9:16' ? 'bg-blue-50 border-blue-500 text-blue-700' : 'border-gray-300 hover:bg-gray-50'
                   }`}
                 >
                   Portrait (9:16)
                 </button>
               </div>
             </div>
          </div>

          {/* Action */}
          <div className="pt-4 border-t">
            {isGenerating ? (
              <div className="text-center py-4">
                <ICONS.Loader className="animate-spin text-blue-600 mx-auto mb-3" size={32} />
                <p className="text-gray-900 font-medium">{statusMessage}</p>
                <p className="text-xs text-gray-500 mt-1">Ne fermez pas cette page.</p>
              </div>
            ) : generatedVideoUrl ? (
              <div className="space-y-4">
                <div className="bg-green-50 text-green-800 p-3 rounded-lg text-sm text-center font-medium">
                  {statusMessage}
                </div>
                <div className="aspect-video bg-black rounded-xl overflow-hidden flex items-center justify-center">
                  <video 
                    src={generatedVideoUrl} 
                    controls 
                    autoPlay 
                    loop 
                    className="max-h-[400px] w-full" 
                  />
                </div>
                <Button fullWidth onClick={() => setGeneratedVideoUrl(null)}>
                  Générer une autre vidéo
                </Button>
              </div>
            ) : (
              <Button 
                fullWidth 
                size="lg" 
                onClick={handleGenerate} 
                disabled={!selectedImage || !prompt}
              >
                Générer la vidéo
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoStudio;