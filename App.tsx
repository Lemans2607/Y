import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Feed from './components/Feed';
import Network from './components/Network';
import Chat from './components/Chat';
import RoadAssistant from './components/RoadAssistant';
import VideoStudio from './components/VideoStudio';
import Register from './components/Register';
import Input from './components/Input';
import Button from './components/Button';
import { ICONS, SPECIALIZATIONS_LIST } from './constants';
import { Notification } from './types';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [currentView, setCurrentView] = useState('feed');
  
  // User State
  const [userStatus, setUserStatus] = useState<'available' | 'busy' | 'off'>('available');
  const [notifications] = useState<Notification[]>([
    { id: '1', type: 'system', content: 'Bienvenue sur DriveConnect ! Complétez votre profil.', timestamp: 'À l\'instant', read: false },
    { id: '2', type: 'contact', content: 'Samuel Eto souhaite se connecter avec vous.', timestamp: 'Il y a 5 min', read: false }
  ]);

  // Status visual helpers
  const getStatusColor = (s: string) => {
    switch(s) {
      case 'available': return 'bg-green-500';
      case 'busy': return 'bg-red-500';
      case 'off': return 'bg-gray-400';
      default: return 'bg-gray-400';
    }
  };

  const getStatusLabel = (s: string) => {
    switch(s) {
      case 'available': return 'Disponible';
      case 'busy': return 'Occupé';
      case 'off': return 'Hors ligne';
      default: return 'Inconnu';
    }
  };

  // --- Auth Pages ---

  if (!isAuthenticated) {
    if (isRegistering) {
      return (
        <Register 
          onLogin={() => setIsAuthenticated(true)} 
          onSwitchToLogin={() => setIsRegistering(false)} 
        />
      );
    }

    // Login Page
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <div className="bg-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg transform -rotate-3">
              <ICONS.Award className="text-white" size={32} />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Bienvenue sur DriveConnect</h1>
            <p className="text-gray-500 mt-2">La plateforme n°1 pour les chauffeurs au Cameroun</p>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); setIsAuthenticated(true); }} className="space-y-4">
            <Input label="Email" type="email" placeholder="votre@email.cm" icon={<ICONS.User size={18} />} />
            <Input label="Mot de passe" type="password" placeholder="••••••••" />
            
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded text-blue-600 focus:ring-blue-500" />
                <span className="text-gray-600">Se souvenir de moi</span>
              </label>
              <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">Mot de passe oublié ?</a>
            </div>

            <Button type="submit" fullWidth className="mt-6">
              Se connecter
            </Button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-100 text-center">
            <p className="text-gray-600 mb-4">Pas encore de compte ?</p>
            <Button variant="outline" fullWidth onClick={() => setIsRegistering(true)}>
              Créer un compte Chauffeur
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // --- Main App ---

  return (
    <div className="min-h-screen bg-[#f3f4f6]">
      <Navbar 
        currentView={currentView} 
        onChangeView={setCurrentView} 
        notifications={notifications}
      />
      
      <main className="md:ml-64 p-4 md:p-8 pt-20 md:pt-8 min-h-screen transition-all duration-300">
        <div className="max-w-6xl mx-auto">
           {/* Desktop Header with Notifications (Mock placement) */}
           <div className="hidden md:flex justify-end mb-4">
              <div className="flex items-center gap-4">
                 <div className="bg-white px-4 py-2 rounded-full shadow-sm flex items-center gap-2">
                    <span className="text-sm text-gray-600">Mon statut:</span>
                    <select 
                      value={userStatus} 
                      onChange={(e) => setUserStatus(e.target.value as any)}
                      className="bg-transparent font-semibold text-sm focus:outline-none cursor-pointer"
                    >
                      <option value="available">🟢 Disponible</option>
                      <option value="busy">🔴 Occupé</option>
                      <option value="off">⚫ Hors ligne</option>
                    </select>
                 </div>
                 <button className="relative bg-white p-2 rounded-full shadow-sm hover:bg-gray-50 text-gray-600">
                    <ICONS.Bell size={20} />
                    {notifications.some(n => !n.read) && (
                      <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></span>
                    )}
                 </button>
              </div>
           </div>

          {currentView === 'feed' && (
            <div className="animate-fade-in">
              <header className="mb-6 flex justify-between items-center">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Bonjour, Jean 👋</h1>
                  <p className="text-gray-500">Voici ce qui se passe sur la route aujourd'hui.</p>
                </div>
                <div className="hidden md:block">
                  <Button size="sm" variant="secondary" className="gap-2">
                    <ICONS.AlertTriangle size={18} /> Signaler un incident
                  </Button>
                </div>
              </header>
              <Feed />
            </div>
          )}

          {currentView === 'network' && (
            <div className="animate-fade-in">
              <Network />
            </div>
          )}

          {currentView === 'studio' && (
            <div className="animate-fade-in">
               <VideoStudio />
            </div>
          )}

          {currentView === 'assistant' && (
            <div className="animate-fade-in h-full">
               <RoadAssistant />
            </div>
          )}

          {currentView === 'messages' && (
            <div className="animate-fade-in">
              <Chat />
            </div>
          )}

          {currentView === 'profile' && (
            <div className="animate-fade-in bg-white rounded-xl shadow-sm p-6 max-w-2xl mx-auto">
               <div className="flex flex-col items-center text-center mb-6 relative">
                 <div className="absolute top-0 right-0">
                    <div className="relative inline-block text-left">
                      <select 
                        value={userStatus}
                        onChange={(e) => setUserStatus(e.target.value as any)}
                        className="appearance-none bg-white border rounded-lg py-1 pl-3 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                         <option value="available">Disponible</option>
                         <option value="busy">Occupé</option>
                         <option value="off">Hors ligne</option>
                      </select>
                      <div className={`absolute top-2 right-2 w-2 h-2 rounded-full pointer-events-none ${getStatusColor(userStatus)}`}></div>
                    </div>
                 </div>

                 <div className="w-24 h-24 rounded-full bg-gray-200 mb-4 overflow-hidden border-4 border-blue-50">
                    <img src="https://picsum.photos/seed/jean/200/200" alt="Profile" className="w-full h-full object-cover" />
                 </div>
                 <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                   Jean Abena <ICONS.CheckCircle className="text-blue-500" size={20} />
                 </h2>
                 <p className="text-gray-500">Chauffeur Professionnel • Douala</p>
                 <div className={`mt-2 px-3 py-1 rounded-full text-xs font-bold text-white uppercase ${getStatusColor(userStatus)}`}>
                   {getStatusLabel(userStatus)}
                 </div>
               </div>

               <div className="grid grid-cols-2 gap-4 mb-8">
                 <div className="bg-blue-50 p-4 rounded-xl text-center">
                   <p className="text-3xl font-bold text-blue-600">8</p>
                   <p className="text-xs text-blue-800 uppercase font-semibold mt-1">Années d'Exp.</p>
                 </div>
                 <div className="bg-orange-50 p-4 rounded-xl text-center">
                   <p className="text-3xl font-bold text-orange-600">4.9</p>
                   <p className="text-xs text-orange-800 uppercase font-semibold mt-1">Note Moyenne</p>
                 </div>
               </div>

               <div className="space-y-6">
                 <div>
                   <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                     <ICONS.FileText size={18} className="text-gray-400" /> Permis & Certifications
                   </h3>
                   <div className="flex gap-2">
                     <span className="bg-green-100 text-green-700 px-3 py-1 rounded-lg text-sm font-bold border border-green-200">Permis B</span>
                     <span className="bg-green-100 text-green-700 px-3 py-1 rounded-lg text-sm font-bold border border-green-200">Permis D</span>
                   </div>
                 </div>

                 <div>
                   <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                     <ICONS.Briefcase size={18} className="text-gray-400" /> Spécialisations
                   </h3>
                   <div className="flex flex-wrap gap-2">
                     {['Transport Urbain', 'Taxi'].map(s => (
                        <span key={s} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg text-sm border border-gray-200">{s}</span>
                     ))}
                   </div>
                 </div>

                 <div>
                   <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                     <ICONS.User size={18} className="text-gray-400" /> Bio
                   </h3>
                   <p className="text-gray-600 bg-gray-50 p-3 rounded-lg text-sm">
                     Chauffeur de taxi expérimenté à Douala. Conduite prudente et véhicule climatisé. Disponible pour courses longues distances sur réservation.
                   </p>
                 </div>

                 <Button variant="outline" fullWidth className="gap-2 text-red-500 border-red-200 hover:bg-red-50 hover:text-red-600" onClick={() => setIsAuthenticated(false)}>
                   <ICONS.LogOut size={18} /> Se déconnecter
                 </Button>
               </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;