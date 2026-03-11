import { TrendingUp, Star, ShoppingCart, Zap, CheckCircle } from 'lucide-react';

export default function ProductCard({ product, onGenerate }) {
  const discount = product.original_price
    ? Math.round((1 - product.price / product.original_price) * 100)
    : 0;

  const isReady = product.status === 'ready';

  return (
    <div className="glass glass-hover overflow-hidden group">
      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={product.images?.[0] || 'https://placehold.co/400x400/0c0c1d/e94560?text=Produto'}
          alt={product.title}
          className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/80 via-transparent to-transparent" />

        {/* Badges */}
        {discount > 0 && (
          <span className="absolute top-3 right-3 bg-gradient-to-r from-accent to-pink-500 text-white text-xs font-bold px-2.5 py-1 rounded-lg shadow-lg shadow-accent/30">
            -{discount}%
          </span>
        )}
        <div className="absolute top-3 left-3 bg-black/50 backdrop-blur-md text-white text-xs px-2.5 py-1 rounded-lg flex items-center gap-1.5 border border-white/10">
          <TrendingUp size={12} className="text-accent" />
          <span className="font-semibold">{product.trending_score?.toFixed(0)}</span>
        </div>

        {/* Price overlay */}
        <div className="absolute bottom-3 left-3">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-white drop-shadow-lg">
              R${product.price?.toFixed(2)}
            </span>
            {product.original_price && (
              <span className="text-xs text-white/50 line-through">
                R${product.original_price?.toFixed(2)}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-sm font-semibold mb-3 line-clamp-2 leading-relaxed">{product.title}</h3>

        <div className="flex items-center gap-3 text-xs text-text-secondary mb-5">
          <span className="flex items-center gap-1">
            <Star size={12} className="text-yellow-400 fill-yellow-400" />
            <span className="font-medium text-text-primary">{product.rating}</span>
          </span>
          <span className="w-1 h-1 rounded-full bg-text-muted" />
          <span className="flex items-center gap-1">
            <ShoppingCart size={12} />
            {product.sales_count?.toLocaleString('pt-BR')}
          </span>
          <span className="w-1 h-1 rounded-full bg-text-muted" />
          <span className="px-2 py-0.5 rounded-md bg-bg-glass border border-border text-[10px] uppercase font-semibold tracking-wider">
            {product.source === 'tiktok_shop' ? 'TikTok' : product.source}
          </span>
        </div>

        <button
          onClick={() => onGenerate?.(product.id)}
          disabled={isReady}
          className={`w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300 ${
            isReady
              ? 'bg-success/10 text-success border border-success/20 cursor-default'
              : 'btn-primary'
          }`}
        >
          {isReady ? (
            <>
              <CheckCircle size={16} />
              <span>Anuncio Pronto</span>
            </>
          ) : (
            <>
              <Zap size={16} />
              <span>Gerar Anuncio</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
