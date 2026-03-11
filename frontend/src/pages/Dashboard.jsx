import { useEffect, useState } from 'react';
import { TrendingUp, Video, Package, Zap, ArrowRight, Flame } from 'lucide-react';
import { Link } from 'react-router-dom';
import PipelineStatus from '../components/PipelineStatus';
import ProductCard from '../components/ProductCard';
import VideoCard from '../components/VideoCard';
import { getProducts, getReadyVideos, runPipeline, runProductPipeline } from '../services/api';

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const [videos, setVideos] = useState([]);
  const [pipelineStatus, setPipelineStatus] = useState('idle');
  const [pipelineResult, setPipelineResult] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [prodRes, vidRes] = await Promise.all([
        getProducts({ limit: 4, sort_by: 'trending_score' }),
        getReadyVideos(),
      ]);
      setProducts(prodRes.data);
      setVideos(vidRes.data);
    } catch {
      // First access, no data yet
    }
  };

  const handleRunPipeline = async () => {
    setPipelineStatus('running');
    try {
      const res = await runPipeline();
      setPipelineResult(res.data);
      setPipelineStatus('done');
      loadData();
    } catch {
      setPipelineStatus('error');
    }
  };

  const handleGenerate = async (productId) => {
    try {
      await runProductPipeline(productId);
      loadData();
    } catch (err) {
      console.error('Erro ao gerar anuncio:', err);
    }
  };

  const stats = [
    {
      label: 'Produtos',
      value: products.length,
      icon: Package,
      gradient: 'from-blue-500/20 to-cyan-500/10',
      iconColor: 'text-blue-400',
      borderColor: 'border-blue-500/10',
    },
    {
      label: 'Videos Prontos',
      value: videos.length,
      icon: Video,
      gradient: 'from-emerald-500/20 to-emerald-500/10',
      iconColor: 'text-emerald-400',
      borderColor: 'border-emerald-500/10',
    },
    {
      label: 'Top Score',
      value: products[0]?.trending_score?.toFixed(0) || '—',
      icon: TrendingUp,
      gradient: 'from-yellow-500/20 to-orange-500/10',
      iconColor: 'text-yellow-400',
      borderColor: 'border-yellow-500/10',
    },
    {
      label: 'Gerados',
      value: pipelineResult ? pipelineResult.videos_generated : '—',
      icon: Zap,
      gradient: 'from-accent/20 to-purple/10',
      iconColor: 'text-accent',
      borderColor: 'border-accent/10',
    },
  ];

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-black tracking-tight mb-2">
          <span className="gradient-text">Dashboard</span>
        </h2>
        <p className="text-text-secondary text-sm">Seus anuncios automaticos em tempo real</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        {stats.map(({ label, value, icon: Icon, gradient, iconColor, borderColor }, i) => (
          <div
            key={label}
            className={`glass p-5 animate-fade-in-up stagger-${i + 1}`}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-medium text-text-secondary uppercase tracking-wider">{label}</span>
              <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center border ${borderColor}`}>
                <Icon size={16} className={iconColor} />
              </div>
            </div>
            <span className="text-3xl font-black">{value}</span>
          </div>
        ))}
      </div>

      {/* Pipeline */}
      <div className="mb-8 animate-fade-in-up stagger-2">
        <PipelineStatus status={pipelineStatus} onRun={handleRunPipeline} result={pipelineResult} />
      </div>

      {/* Top Trending */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent/20 to-purple/10 flex items-center justify-center border border-accent/10">
              <Flame size={16} className="text-accent" />
            </div>
            <h3 className="text-lg font-bold">Top Trending</h3>
          </div>
          <Link to="/trending" className="btn-ghost px-4 py-2 text-xs flex items-center gap-1.5 no-underline">
            Ver todos <ArrowRight size={12} />
          </Link>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-4 gap-4">
            {products.map((p, i) => (
              <div key={p.id} className={`animate-fade-in-up stagger-${i + 1}`}>
                <ProductCard product={p} onGenerate={handleGenerate} />
              </div>
            ))}
          </div>
        ) : (
          <div className="glass p-12 text-center">
            <div className="w-16 h-16 rounded-2xl bg-bg-glass border border-border flex items-center justify-center mx-auto mb-4">
              <Package size={24} className="text-text-muted" />
            </div>
            <p className="text-text-secondary text-sm mb-1">Nenhum produto ainda</p>
            <p className="text-text-muted text-xs">Clique em "Rodar Agora" para descobrir produtos trending</p>
          </div>
        )}
      </div>

      {/* Videos Prontos */}
      <div>
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500/20 to-emerald-500/10 flex items-center justify-center border border-emerald-500/10">
              <Video size={16} className="text-emerald-400" />
            </div>
            <h3 className="text-lg font-bold">Prontos para Postar</h3>
          </div>
          <Link to="/videos" className="btn-ghost px-4 py-2 text-xs flex items-center gap-1.5 no-underline">
            Ver todos <ArrowRight size={12} />
          </Link>
        </div>

        {videos.length > 0 ? (
          <div className="grid grid-cols-3 gap-4">
            {videos.slice(0, 3).map((v, i) => (
              <div key={v.id} className={`animate-fade-in-up stagger-${i + 1}`}>
                <VideoCard video={v} />
              </div>
            ))}
          </div>
        ) : (
          <div className="glass p-12 text-center">
            <div className="w-16 h-16 rounded-2xl bg-bg-glass border border-border flex items-center justify-center mx-auto mb-4">
              <Video size={24} className="text-text-muted" />
            </div>
            <p className="text-text-secondary text-sm mb-1">Nenhum video gerado</p>
            <p className="text-text-muted text-xs">Rode o pipeline para gerar anuncios automaticamente</p>
          </div>
        )}
      </div>
    </div>
  );
}
