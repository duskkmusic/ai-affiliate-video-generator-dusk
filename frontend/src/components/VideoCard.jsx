import { Download, Copy, Check, Play, Clock, Hash } from 'lucide-react';
import { useState } from 'react';

export default function VideoCard({ video }) {
  const [copied, setCopied] = useState(false);

  const copyLink = () => {
    if (video.affiliate_link) {
      navigator.clipboard.writeText(video.affiliate_link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="glass glass-hover overflow-hidden group">
      {/* Video Preview */}
      <div className="relative overflow-hidden h-72 bg-bg-secondary flex items-center justify-center">
        {video.thumbnail_url ? (
          <img src={video.thumbnail_url} alt={video.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <div className="flex flex-col items-center gap-3 text-text-muted">
            <div className="w-16 h-16 rounded-full bg-bg-glass border border-border flex items-center justify-center">
              <Play size={24} className="ml-1" />
            </div>
            <span className="text-xs">Preview</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/90 via-bg-primary/20 to-transparent" />

        {/* Status badge */}
        <div className={`absolute top-3 left-3 text-xs px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 backdrop-blur-md border ${
          video.status === 'ready'
            ? 'bg-success/15 text-success border-success/20'
            : video.status === 'generating'
            ? 'bg-warning/15 text-warning border-warning/20'
            : 'bg-white/5 text-text-secondary border-white/10'
        }`}>
          <div className={`w-1.5 h-1.5 rounded-full ${
            video.status === 'ready' ? 'bg-success' :
            video.status === 'generating' ? 'bg-warning animate-pulse' : 'bg-text-muted'
          }`} />
          {video.status === 'ready' ? 'Pronto' : video.status === 'generating' ? 'Gerando...' : 'Pendente'}
        </div>

        {/* Duration badge */}
        <div className="absolute bottom-3 right-3 bg-black/50 backdrop-blur-md text-white text-xs px-2.5 py-1 rounded-lg flex items-center gap-1.5 border border-white/10">
          <Clock size={10} />
          {video.duration_seconds}s
        </div>

        {/* Format badge */}
        <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-md text-white text-[10px] px-2 py-1 rounded-lg font-mono border border-white/10">
          {video.format}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-sm font-semibold mb-2 line-clamp-2 leading-relaxed">{video.title}</h3>

        {video.script && (
          <p className="text-xs text-text-secondary mb-3 line-clamp-2 leading-relaxed">{video.script}</p>
        )}

        {video.hashtags && (
          <div className="flex items-center gap-1.5 mb-5">
            <Hash size={11} className="text-accent shrink-0" />
            <p className="text-xs text-accent/70 line-clamp-1">{video.hashtags}</p>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2">
          <a
            href={`/api/videos/${video.id}/download`}
            className="btn-primary flex-1 py-3 text-sm flex items-center justify-center gap-2 no-underline"
          >
            <Download size={15} />
            <span>Baixar Video</span>
          </a>
          <button
            onClick={copyLink}
            className={`btn-ghost px-4 py-3 text-sm flex items-center gap-2 transition-all duration-200 ${
              copied ? 'border-success/30 text-success bg-success/5' : ''
            }`}
          >
            {copied ? <Check size={15} /> : <Copy size={15} />}
            <span className="hidden xl:inline">{copied ? 'Copiado!' : 'Link'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
