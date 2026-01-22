import React, { useState } from 'react';
import { MOCK_DRIVERS } from '../mockData';
import { CITIES, LICENSE_TYPES, ICONS, getSpecIcon } from '../constants';
import Button from './Button';
import { DriverProfile } from '../types';

const Network: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [nearbyMode, setNearbyMode] = useState(false);

  // Extend mock driver type locally to handle simulated distance
  type DriverWithDistance = DriverProfile & { distance?: number };
  const [driversWithDistance, setDriversWithDistance] = useState<DriverWithDistance[]>(MOCK_DRIVERS);

  const toggleFavorite = (id: string) => {
    const newFavs = new Set(favorites);
    if (newFavs.has(id)) {
      newFavs.delete(id);
    } else {
      newFavs.add(id);
    }
    setFavorites(newFavs);
  };

  const handleLocateMe = () => {
    setIsLocating(true);
    setNearbyMode(true);
    
    // Simulate Geolocation API delay
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // Mock logic: Assign random distances to drivers to simulate "Nearby"
          // In a real app, calculate distance between position.coords and driver.coords
          const locatedDrivers = MOCK_DRIVERS.map(d => ({
            ...d,
            distance: Math.floor(Math.random() * 15) + 1 // Random 1-15km
          })).sort((a, b) => (a.distance || 0) - (b.distance || 0));
          
          setDriversWithDistance(locatedDrivers);
          setIsLocating(false);
        },
        (error) => {
          console.error("Locating failed", error);
          setIsLocating(false);
          setNearbyMode(false);
          alert("Impossible de récupérer votre position.");
        }
      );
    } else {
      setIsLocating(false);
      alert("La géolocalisation n'est pas supportée par votre navigateur.");
    }
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCity('');
    setSelectedCategory('');
    setNearbyMode(false);
    setDriversWithDistance(MOCK_DRIVERS);
  };

  const filteredDrivers = driversWithDistance.filter(driver => {
    const matchesSearch = (driver.firstName + ' ' + driver.lastName).toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCity = selectedCity ? driver.city === selectedCity : true;
    const matchesCategory = selectedCategory ? driver.categories.includes(selectedCategory as any) : true;
    const matchesFavorite = showFavoritesOnly ? favorites.has(driver.id) : true;
    return matchesSearch && matchesCity && matchesCategory && matchesFavorite;
  });

  return (
    <div className="pb-20 md:pb-0">
      {/* Search Header */}
      <div className="bg-white p-4 rounded-xl shadow-sm mb-6 sticky top-0 md:static z-20">
        <div className="flex justify-between items-center mb-4">
           <h2 className="text-xl font-bold text-gray-900">Trouver des chauffeurs</h2>
           <div className="flex gap-2">
             <button 
               onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
               className={`p-2 rounded-lg transition-colors ${showFavoritesOnly ? 'bg-red-50 text-red-600' : 'text-gray-400 hover:bg-gray-50'}`}
               title="Voir mes favoris"
             >
               <ICONS.Heart size={20} fill={showFavoritesOnly ? "currentColor" : "none"} />
             </button>
           </div>
        </div>
        
        <div className="space-y-3">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <ICONS.Search className="absolute left-3 top-3 text-gray-400" size={20} />
              <input 
                type="text"
                placeholder="Rechercher par nom..." 
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border-transparent rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500 transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button 
              onClick={handleLocateMe}
              className={`px-4 rounded-lg flex items-center gap-2 font-medium transition-all ${
                nearbyMode ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {isLocating ? <ICONS.Loader className="animate-spin" size={18}/> : <ICONS.Navigation size={18} />}
              <span className="hidden md:inline">{nearbyMode ? 'À proximité' : 'Autour de moi'}</span>
            </button>
          </div>
          
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
            <select 
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              disabled={nearbyMode} // Disable city filter when using geolocation
              className="bg-gray-50 border-none rounded-lg py-2 pl-3 pr-8 text-sm min-w-[140px] disabled:opacity-50"
            >
              <option value="">{nearbyMode ? 'Localisation auto' : 'Toutes les villes'}</option>
              {!nearbyMode && CITIES.map(city => <option key={city} value={city}>{city}</option>)}
            </select>

            <select 
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-gray-50 border-none rounded-lg py-2 pl-3 pr-8 text-sm min-w-[140px]"
            >
              <option value="">Tous les permis</option>
              {LICENSE_TYPES.map(type => <option key={type} value={type}>Permis {type}</option>)}
            </select>

            {(nearbyMode || searchTerm || selectedCity || selectedCategory || showFavoritesOnly) && (
              <button onClick={clearFilters} className="text-sm text-blue-600 font-medium whitespace-nowrap px-2">
                Effacer filtres
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDrivers.map(driver => (
          <div key={driver.id} className="bg-white rounded-xl shadow-sm p-5 border border-transparent hover:border-blue-100 transition-all relative group">
            
            <button 
              onClick={() => toggleFavorite(driver.id)}
              className="absolute top-4 right-4 text-gray-300 hover:text-red-500 transition-colors z-10"
            >
              <ICONS.Heart size={20} fill={favorites.has(driver.id) ? "#ef4444" : "none"} className={favorites.has(driver.id) ? "text-red-500" : ""} />
            </button>

            <div className="flex items-start gap-4 mb-4">
              <img src={driver.avatarUrl} alt={driver.lastName} className="w-16 h-16 rounded-lg object-cover bg-gray-100" />
              <div className="flex-1 min-w-0 pr-6">
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-gray-900 truncate">
                    {driver.firstName} {driver.lastName}
                  </h3>
                  {driver.isVerified && (
                     <span className="text-blue-500" title="Identité vérifiée"><ICONS.CheckCircle size={18} /></span>
                  )}
                </div>
                
                {/* Specialization with Icon */}
                <div className="flex items-center gap-1.5 text-sm text-gray-700 mb-1">
                   {React.createElement(getSpecIcon(driver.specializations[0]), { size: 14, className: "text-blue-600" })}
                   <span className="truncate">{driver.specializations[0]}</span>
                </div>

                <div className="flex items-center gap-1 text-xs text-gray-400">
                  <ICONS.MapPin size={12} />
                  {nearbyMode ? (
                    <span className="text-green-600 font-medium">{driver.distance} km</span>
                  ) : (
                    driver.city
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {driver.categories.map(cat => (
                <span key={cat} className="px-2 py-0.5 rounded text-xs font-bold bg-blue-100 text-blue-700 border border-blue-200">
                  Permis {cat}
                </span>
              ))}
              <span className="px-2 py-0.5 rounded text-xs bg-gray-100 text-gray-600">
                {driver.yearsExperience} ans d'exp.
              </span>
            </div>

            <p className="text-sm text-gray-600 line-clamp-2 mb-4 h-10">
              {driver.bio}
            </p>

            <div className="flex gap-2">
              <Button variant="outline" className="flex-1 text-sm py-1.5">
                Profil
              </Button>
              <Button className="flex-1 text-sm py-1.5 gap-1">
                <ICONS.MessageSquare size={16} /> Contacter
              </Button>
            </div>
          </div>
        ))}

        {filteredDrivers.length === 0 && (
           <div className="col-span-full py-10 text-center text-gray-500">
             <ICONS.Search className="mx-auto mb-2 opacity-20" size={48} />
             <p>Aucun chauffeur trouvé avec ces critères.</p>
             <button onClick={clearFilters} className="mt-2 text-blue-600 text-sm font-medium">Réinitialiser la recherche</button>
           </div>
        )}
      </div>
    </div>
  );
};

export default Network;