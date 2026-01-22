import React, { useState } from 'react';
import Input from './Input';
import Button from './Button';
import { ICONS, CITIES, LICENSE_TYPES, SPECIALIZATIONS_LIST } from '../constants';

interface RegisterProps {
  onLogin: () => void;
  onSwitchToLogin: () => void;
}

const Register: React.FC<RegisterProps> = ({ onLogin, onSwitchToLogin }) => {
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedSpecs, setSelectedSpecs] = useState<string[]>([]);

  const toggleSpec = (spec: string) => {
    if (selectedSpecs.includes(spec)) {
      setSelectedSpecs(selectedSpecs.filter(s => s !== spec));
    } else {
      setSelectedSpecs([...selectedSpecs, spec]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      setIsLoading(true);
      // Simulate API call
      setTimeout(() => {
        setIsLoading(false);
        onLogin();
      }, 1500);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col justify-center py-12 px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className="bg-blue-600 p-3 rounded-xl shadow-lg">
             <ICONS.Award className="text-white" size={32} />
          </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Créer un compte Chauffeur
        </h2>
        <div className="mt-4 flex justify-center gap-2">
           {[1, 2, 3].map(i => (
             <div key={i} className={`h-1.5 w-8 rounded-full ${step >= i ? 'bg-blue-600' : 'bg-gray-200'}`} />
           ))}
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 border border-gray-100">
          <form className="space-y-6" onSubmit={handleSubmit}>
            
            {/* STEP 1: Personal Info */}
            {step === 1 && (
              <div className="animate-fade-in">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Informations Personnelles</h3>
                <Input label="Prénom" placeholder="Jean" icon={<ICONS.User size={18} />} required />
                <Input label="Nom" placeholder="Dupont" required />
                <Input label="Email" type="email" placeholder="jean@exemple.cm" required />
                <Input label="Mot de passe" type="password" required />
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Ville de résidence</label>
                  <select className="w-full rounded-lg border border-gray-300 py-2 px-3 focus:ring-blue-500 focus:border-blue-500">
                    {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>
            )}

            {/* STEP 2: Driver Details */}
            {step === 2 && (
              <div className="animate-fade-in">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Profil Professionnel</h3>
                <Input label="Numéro de Permis" placeholder="LT-XXXX-XXXX" icon={<ICONS.FileText size={18} />} required />
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Catégories de Permis</label>
                  <div className="flex flex-wrap gap-2">
                    {LICENSE_TYPES.map(type => (
                      <label key={type} className="flex items-center gap-2 cursor-pointer bg-gray-50 px-3 py-2 rounded-lg border hover:border-blue-300">
                        <input type="checkbox" className="rounded text-blue-600 focus:ring-blue-500" />
                        <span className="font-medium">Cat. {type}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Spécialisations (Plusieurs choix)</label>
                  <div className="grid grid-cols-2 gap-2">
                    {SPECIALIZATIONS_LIST.map(spec => (
                      <div 
                        key={spec}
                        onClick={() => toggleSpec(spec)}
                        className={`text-xs p-2 rounded border cursor-pointer transition-colors ${
                          selectedSpecs.includes(spec) 
                            ? 'bg-blue-50 border-blue-500 text-blue-700' 
                            : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                        }`}
                      >
                         {spec}
                      </div>
                    ))}
                  </div>
                </div>

                <Input label="Années d'expérience" type="number" min="0" placeholder="5" required />
              </div>
            )}

            {/* STEP 3: Verification */}
            {step === 3 && (
              <div className="animate-fade-in">
                <h3 className="text-lg font-medium text-gray-900 mb-2">Validation du Permis</h3>
                <p className="text-sm text-gray-500 mb-4">Pour certifier votre profil, veuillez télécharger une photo claire de votre permis.</p>
                
                <div className="space-y-4">
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center hover:bg-gray-50 transition-colors cursor-pointer">
                    <ICONS.ImageIcon className="text-gray-400 mb-2" size={32} />
                    <span className="text-sm font-medium text-blue-600">Télécharger le Recto</span>
                    <span className="text-xs text-gray-400 mt-1">JPG, PNG (Max 5MB)</span>
                  </div>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center hover:bg-gray-50 transition-colors cursor-pointer">
                    <ICONS.ImageIcon className="text-gray-400 mb-2" size={32} />
                    <span className="text-sm font-medium text-blue-600">Télécharger le Verso</span>
                    <span className="text-xs text-gray-400 mt-1">JPG, PNG (Max 5MB)</span>
                  </div>
                </div>

                <div className="mt-4 flex items-start gap-2 bg-blue-50 p-3 rounded-lg">
                  <ICONS.CheckCircle className="text-blue-600 flex-shrink-0" size={16} />
                  <p className="text-xs text-blue-800">Vos documents sont sécurisés et utilisés uniquement pour la vérification de votre compte.</p>
                </div>
              </div>
            )}

            <div className="flex gap-3">
              {step > 1 && (
                <Button type="button" variant="outline" onClick={() => setStep(step - 1)}>
                  Retour
                </Button>
              )}
              <Button type="submit" fullWidth isLoading={isLoading}>
                {step === 3 ? "Terminer l'inscription" : "Suivant"}
              </Button>
            </div>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">
                  Déjà un compte ?
                </span>
              </div>
            </div>

            <div className="mt-6">
              <Button variant="outline" fullWidth onClick={onSwitchToLogin}>
                Se connecter
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;