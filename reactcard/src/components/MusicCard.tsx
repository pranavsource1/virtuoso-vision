import React, { useState } from 'react';


interface MusicCardProps {
  title: string;
  composer: string;
  year?: number;
  img: string;
  videoUrl: string; 
}


const MusicCard: React.FC<MusicCardProps> = ({ title, composer, year, img, videoUrl }) => {
  const [isFavorite, setIsFavorite] = useState<boolean>(false);

  return (
    <div className="w-80 bg-gray-900 rounded-3xl overflow-hidden border border-gray-800 shadow-2xl font-sans hover:-translate-y-1 transition-transform duration-300">
      
      <div className="h-48 w-full relative overflow-hidden group">
         <img 
           src={img} 
           alt={title} 
           className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
         />
         <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-white text-xs font-bold px-2 py-1 rounded-lg border border-white/10">
            {year || 'N/A'}
         </div>
      </div>

      <div className="p-5">
        <div className="mb-4">
          <h2 className="text-xl font-bold text-white mb-1 truncate">{title}</h2>
          <p className="text-gray-400 text-sm font-medium">{composer}</p>
        </div>

        <div className="flex items-center justify-between gap-3">
        
          <button 
            onClick={() => window.open(videoUrl, "_blank")} 
            className="flex-1 bg-white text-black font-bold py-2.5 rounded-xl text-sm hover:bg-gray-200 transition-colors"
          >
            Play Now
          </button>
          
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className={`p-2.5 rounded-xl border transition-all duration-300 ${
              isFavorite 
                ? 'bg-red-500/10 border-red-500 text-red-500' 
                : 'bg-gray-800 border-gray-700 text-gray-400 hover:text-white'
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={isFavorite ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MusicCard;