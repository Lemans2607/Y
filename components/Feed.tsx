import React, { useState } from 'react';
import { MOCK_POSTS, MOCK_DRIVERS } from '../mockData';
import { ICONS } from '../constants';
import Button from './Button';

const Feed: React.FC = () => {
  const [posts, setPosts] = useState(MOCK_POSTS);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const getAuthor = (id: string) => MOCK_DRIVERS.find(d => d.id === id);

  const handleLoadMore = () => {
    setIsLoadingMore(true);
    // Simulate network request
    setTimeout(() => {
      // Duplicate mock posts to simulate new content
      const newPosts = MOCK_POSTS.map(p => ({...p, id: p.id + Math.random().toString(), timestamp: 'Il y a 1j'}));
      setPosts(prev => [...prev, ...newPosts]);
      setIsLoadingMore(false);
    }, 1500);
  };

  return (
    <div className="max-w-2xl mx-auto pb-20 md:pb-0">
      {/* Create Post Input */}
      <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
            <ICONS.User className="text-blue-600" size={20} />
          </div>
          <div className="flex-1">
             <input 
               type="text" 
               placeholder="Quoi de neuf sur la route ?" 
               className="w-full bg-gray-50 rounded-full px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 mb-3"
             />
             <div className="flex justify-between items-center">
               <div className="flex gap-2">
                 <button className="flex items-center gap-1 text-gray-500 hover:text-blue-600 text-sm px-2 py-1 rounded hover:bg-gray-50">
                    <ICONS.ImageIcon size={16} />
                    <span>Photo</span>
                 </button>
                 <button className="flex items-center gap-1 text-gray-500 hover:text-orange-500 text-sm px-2 py-1 rounded hover:bg-gray-50">
                    <ICONS.AlertTriangle size={16} />
                    <span>Alerte</span>
                 </button>
               </div>
               <Button size="sm" className="!py-1 !px-4 text-sm">Publier</Button>
             </div>
          </div>
        </div>
      </div>

      {/* Posts List */}
      <div className="space-y-4">
        {posts.map(post => {
          const author = getAuthor(post.authorId);
          if (!author) return null;

          return (
            <div key={post.id} className="bg-white rounded-xl shadow-sm overflow-hidden animate-fade-in">
              <div className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <img src={author.avatarUrl} alt={author.lastName} className="w-10 h-10 rounded-full" />
                    <div>
                      <h3 className="font-semibold text-gray-900 flex items-center gap-1">
                        {author.firstName} {author.lastName}
                        {author.isVerified && <ICONS.CheckCircle className="text-blue-500" size={14} />}
                      </h3>
                      <div className="flex items-center text-xs text-gray-500 gap-2">
                        <span>{author.city}</span>
                        <span>•</span>
                        <span>{post.timestamp}</span>
                      </div>
                    </div>
                  </div>
                  {post.type === 'alert' && (
                    <span className="bg-red-50 text-red-600 text-xs px-2 py-1 rounded-full font-medium border border-red-100 flex items-center gap-1">
                      <ICONS.AlertTriangle size={12} /> Info Route
                    </span>
                  )}
                  {post.type === 'job' && (
                    <span className="bg-blue-50 text-blue-600 text-xs px-2 py-1 rounded-full font-medium border border-blue-100 flex items-center gap-1">
                      <ICONS.Briefcase size={12} /> Opportunité
                    </span>
                  )}
                </div>
                
                <p className="text-gray-800 mb-3 leading-relaxed">
                  {post.content}
                </p>

                {post.imageUrl && (
                  <div className="mb-3 -mx-4 md:mx-0 md:rounded-lg overflow-hidden">
                    <img src={post.imageUrl} alt="Post content" className="w-full h-48 md:h-64 object-cover" />
                  </div>
                )}

                <div className="flex items-center justify-between pt-3 border-t border-gray-50 text-gray-500 text-sm">
                   <button className="flex items-center gap-1.5 hover:text-blue-600 transition-colors">
                     <ICONS.Award size={18} />
                     <span>{post.likes} Validations</span>
                   </button>
                   <button className="flex items-center gap-1.5 hover:text-blue-600 transition-colors">
                     <ICONS.MessageSquare size={18} />
                     <span>{post.comments} Réponses</span>
                   </button>
                   <button className="flex items-center gap-1.5 hover:text-blue-600 transition-colors">
                     <ICONS.Send size={18} />
                     <span>Partager</span>
                   </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 mb-8 text-center">
        <Button 
            variant="outline" 
            fullWidth 
            onClick={handleLoadMore} 
            isLoading={isLoadingMore}
        >
            Charger plus d'actualités
        </Button>
      </div>
    </div>
  );
};

export default Feed;