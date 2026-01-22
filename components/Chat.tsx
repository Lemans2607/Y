import React, { useState } from 'react';
import { MOCK_DRIVERS, MOCK_MESSAGES } from '../mockData';
import { ICONS } from '../constants';

const Chat: React.FC = () => {
  const [selectedContactId, setSelectedContactId] = useState<string | null>(null);
  const [messageInput, setMessageInput] = useState('');

  // Contacts derived from mock drivers (simplified for demo)
  const contacts = MOCK_DRIVERS.slice(0, 3);
  
  const activeContact = contacts.find(c => c.id === selectedContactId);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if(!messageInput.trim()) return;
    alert("Message envoyé ! (Simulation)");
    setMessageInput("");
  }

  // Calculate height to fit between navbar/header and bottom nav on mobile
  // h-[calc(100dvh-130px)] accounts for top header (approx 70px) and bottom nav (approx 60px)
  return (
    <div className="bg-white rounded-xl shadow-sm border overflow-hidden h-[calc(100dvh-130px)] md:h-[calc(100vh-140px)] flex flex-col md:flex-row">
      {/* Contact List */}
      <div className={`w-full md:w-80 border-r flex flex-col ${selectedContactId ? 'hidden md:flex' : 'flex'} h-full`}>
        <div className="p-4 border-b flex-shrink-0">
          <h2 className="font-bold text-gray-900">Messages</h2>
        </div>
        <div className="flex-1 overflow-y-auto">
          {contacts.map(contact => (
            <div 
              key={contact.id}
              onClick={() => setSelectedContactId(contact.id)}
              className={`p-4 flex items-center gap-3 cursor-pointer hover:bg-gray-50 transition-colors border-b border-gray-50 ${selectedContactId === contact.id ? 'bg-blue-50' : ''}`}
            >
              <div className="relative flex-shrink-0">
                <img src={contact.avatarUrl} alt={contact.firstName} className="w-12 h-12 rounded-full object-cover" />
                {contact.status === 'available' && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-1">
                  <span className="font-semibold text-gray-900 truncate">{contact.firstName}</span>
                  <span className="text-xs text-gray-400">10:30</span>
                </div>
                <p className="text-sm text-gray-500 truncate">Dernier message simulé...</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Window */}
      <div className={`flex-1 flex flex-col ${!selectedContactId ? 'hidden md:flex' : 'flex'} h-full`}>
        {selectedContactId && activeContact ? (
          <>
            {/* Header */}
            <div className="p-4 border-b flex items-center gap-3 bg-white flex-shrink-0">
              <button 
                onClick={() => setSelectedContactId(null)}
                className="md:hidden text-gray-500 hover:text-gray-700"
              >
                <ICONS.ArrowLeft size={24} />
              </button>
              <img src={activeContact.avatarUrl} className="w-10 h-10 rounded-full flex-shrink-0" alt="Active" />
              <div className="min-w-0">
                <h3 className="font-bold text-gray-900 truncate">{activeContact.firstName} {activeContact.lastName}</h3>
                <span className="text-xs text-green-600 flex items-center gap-1">
                   <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> En ligne
                </span>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 bg-gray-50 p-4 overflow-y-auto space-y-4">
              <div className="flex justify-center">
                 <span className="text-xs text-gray-400 bg-gray-200 px-3 py-1 rounded-full">Aujourd'hui</span>
              </div>
              
              {MOCK_MESSAGES.filter(m => m.senderId === selectedContactId || (m.senderId === 'currentUser' && m.receiverId === selectedContactId)).map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.senderId === 'currentUser' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] md:max-w-[75%] px-4 py-2 rounded-2xl ${
                      msg.senderId === 'currentUser' 
                        ? 'bg-blue-600 text-white rounded-br-none' 
                        : 'bg-white text-gray-800 shadow-sm rounded-bl-none'
                    }`}>
                      <p className="text-sm break-words">{msg.content}</p>
                      <p className={`text-[10px] mt-1 text-right ${msg.senderId === 'currentUser' ? 'text-blue-200' : 'text-gray-400'}`}>
                        {msg.timestamp}
                      </p>
                    </div>
                  </div>
              ))}
              
              {/* Fake message for demo */}
               <div className="flex justify-start">
                    <div className="max-w-[85%] md:max-w-[75%] px-4 py-2 rounded-2xl bg-white text-gray-800 shadow-sm rounded-bl-none">
                      <p className="text-sm">Bonjour ! Je suis intéressé par ton annonce.</p>
                      <p className="text-[10px] mt-1 text-right text-gray-400">10:30</p>
                    </div>
                  </div>
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t flex-shrink-0">
              <form onSubmit={handleSend} className="flex gap-2">
                <input 
                  type="text" 
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder="Écrivez votre message..."
                  className="flex-1 bg-gray-100 border-0 rounded-full px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
                <button type="submit" className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors flex-shrink-0">
                  <ICONS.Send size={20} />
                </button>
              </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-400 p-8 text-center bg-gray-50 h-full">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm">
              <ICONS.MessageSquare size={32} />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-1">Vos Messages</h3>
            <p>Sélectionnez un chauffeur pour démarrer une conversation</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Chat;