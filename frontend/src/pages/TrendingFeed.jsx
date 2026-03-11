import { useEffect, useState } from 'react';
import { TrendingUp, RefreshCw, Flame, ArrowUpRight, Search } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { getProducts, getTrends, runProductPipeline } from '../services/api';

export default function TrendingFeed() {
  const [products, setProducts] = useState([]);
  const [trends, setTrends] = useState([]);
  const [filter, setFilter] = useState('all');
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setRefreshing(true);
    try {
      const [prodRes, trendRes] = await Promise.all([
        getProducts({ sort_by: 'trending_score', limit: 50 }),
        getTrends({ limit: 20 }),
      ]);
      setProducts(prodRes.data);
      setTrends(trendRes.data);
    } catch {
      // empty
    } finally {
      setRefreshing(false);
    }
  };

  const handleGenerate = async (productId) => {
    try {
      await runProductPipeline(productId);
      loadData();
    } catch (err) {
      console.error('Erro:', err);
    }
  };

  const filteredProducts = filter === 'all'
    ? products
    : products.filter((p) => p.source === filter);

  const filters = [
    { key: 'all', label: 'Todos' },
    { key: 'shopee', label: 'Shopee' },
    { key: 'tiktok_shop', label: 'TikTok Shop' },
  ];

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-black tracking-tight mb-2">
            <span className="gradient-text">Trending</span>
          </h2>
          <p className="text-text-secondary text-sm">Produtos viralizando nas redes sociais</p>
        </div>
        <button
          onClick={loadData}
          disabled={refreshing}
          className="btn-ghost px-5 py-2.5 text-sm flex items-center gap-2"
        >
          <RefreshCw size={15} className={refreshing ? 'animate-spin' : ''} />
          Atualizar
        </button>
      </div>

      {/* Trending Keywords */}
      {trends.length > 0 && (
        <div className="mb-7 animate-fade-in-up stagger-1">
          <div className="flex items-center gap-2 mb-4">
            <Flame size={14} className="text-accent" />
            <h3 className="text-xs font-semibold text-text-secondary uppercase tracking-wider">
              Tendencias Atuais
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {trends.map((t) => (
              <div
                key={t.id}
                className="glass px-4 py-2.5 text-sm flex items-center gap-2.5 group cursor-default hover:border-accent/20 transition-all"
              >
                <TrendingUp size={13} className="text-accent" />
                <span className="font-medium">{t.keyword}</span>
                <div className="h-3 w-px bg-border" />
                <span className="text-xs text-text-muted">
                  {(t.volume / 1000).toFixed(0)}K
                </span>
                <span className="text-xs font-semibold text-success flex items-center gap-0.5">
                  <ArrowUpRight size={10} />
                  {t.growth_rate}%
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex gap-2 mb-7 animate-fade-in-up stagger-2">
        {filters.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 border ${
              filter === key
                ? 'bg-gradient-to-r from-accent/15 to-purple/10 text-white border-accent/20'
                : 'bg-transparent text-text-secondary border-border hover:text-text-primary hover:border-border-hover'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-4 gap-4">
          {filteredProducts.map((p, i) => (
            <div key={p.id} className={`animate-fade-in-up stagger-${(i % 4) + 1}`}>
              <ProductCard product={p} onGenerate={handleGenerate} />
            </div>
          ))}
        </div>
      ) : (
        <div className="glass p-16 text-center">
          <div className="w-20 h-20 rounded-2xl bg-bg-glass border border-border flex items-center justify-center mx-auto mb-5">
            <Search size={28} className="text-text-muted" />
          </div>
          <p className="text-text-secondary text-sm mb-1">Nenhum produto trending encontrado</p>
          <p className="text-text-muted text-xs">Rode o pipeline no Dashboard para descobrir produtos</p>
        </div>
      )}
    </div>
  );
}
