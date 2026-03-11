import { useEffect, useState } from 'react';
import { Clapperboard } from 'lucide-react';
import VideoCard from '../components/VideoCard';
import { getVideos } from '../services/api';

export default function VideosReady() {
  const [videos, setVideos] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadVideos();
  }, []);

  const loadVideos = async () => {
    try {
      const res = await getVideos({ limit: 50 });
      setVideos(res.data);
    } catch {
      // empty
    }
  };

  const filteredVideos = filter === 'all'
    ? videos
    : videos.filter((v) => v.status === filter);

  const filterItems = [
    { key: 'all', label: 'Todos', count: videos.length },
    { key: 'ready', label: 'Prontos', count: videos.filter(v => v.status === 'ready').length },
    { key: 'generating', label: 'Gerando', count: videos.filter(v => v.status === 'generating').length },
    { key: 'pending', label: 'Pendentes', count: videos.filter(v => v.status === 'pending').length },
  ];

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-black tracking-tight mb-2">
          <span className="gradient-text">Videos</span>
        </h2>
        <p className="text-text-secondary text-sm">
          Baixe os videos e copie os links para postar no TikTok e Kwai
        </p>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-7 animate-fade-in-up stagger-1">
        {filterItems.map(({ key, label, count }) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 border flex items-center gap-2 ${
              filter === key
                ? 'bg-gradient-to-r from-accent/15 to-purple/10 text-white border-accent/20'
                : 'bg-transparent text-text-secondary border-border hover:text-text-primary hover:border-border-hover'
            }`}
          >
            {label}
            {count > 0 && (
              <span className={`text-xs px-1.5 py-0.5 rounded-md ${
                filter === key ? 'bg-accent/20 text-accent' : 'bg-bg-glass text-text-muted'
              }`}>
                {count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Videos Grid */}
      {filteredVideos.length > 0 ? (
        <div className="grid grid-cols-3 gap-4">
          {filteredVideos.map((v, i) => (
            <div key={v.id} className={`animate-fade-in-up stagger-${(i % 3) + 1}`}>
              <VideoCard video={v} />
            </div>
          ))}
        </div>
      ) : (
        <div className="glass p-16 text-center">
          <div className="w-20 h-20 rounded-2xl bg-bg-glass border border-border flex items-center justify-center mx-auto mb-5">
            <Clapperboard size={28} className="text-text-muted" />
          </div>
          <p className="text-text-secondary text-sm mb-1">Nenhum video encontrado</p>
          <p className="text-text-muted text-xs">Rode o pipeline para gerar anuncios automaticamente</p>
        </div>
      )}
    </div>
  );
}
