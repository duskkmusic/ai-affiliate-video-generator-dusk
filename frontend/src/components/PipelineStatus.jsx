import { Loader, Play, CheckCircle, AlertCircle, Zap, Clock } from 'lucide-react';

export default function PipelineStatus({ status, onRun, result }) {
  const statusConfig = {
    idle: { color: 'text-text-secondary', bg: 'bg-bg-glass', borderColor: 'border-border' },
    running: { color: 'text-accent', bg: 'bg-accent/5', borderColor: 'border-accent/20' },
    done: { color: 'text-success', bg: 'bg-success/5', borderColor: 'border-success/20' },
    error: { color: 'text-red-400', bg: 'bg-red-500/5', borderColor: 'border-red-500/20' },
  };

  const config = statusConfig[status] || statusConfig.idle;

  return (
    <div className={`glass p-6 ${config.borderColor} transition-all duration-500`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          {/* Icon */}
          <div className={`w-12 h-12 rounded-xl ${config.bg} flex items-center justify-center border ${config.borderColor}`}>
            {status === 'running' ? (
              <Loader size={22} className="text-accent animate-spin" />
            ) : status === 'done' ? (
              <CheckCircle size={22} className="text-success" />
            ) : status === 'error' ? (
              <AlertCircle size={22} className="text-red-400" />
            ) : (
              <Zap size={22} className="text-text-secondary" />
            )}
          </div>

          {/* Text */}
          <div>
            <h3 className="text-base font-bold mb-0.5">Pipeline Automatico</h3>
            <p className="text-sm text-text-secondary flex items-center gap-2">
              {status === 'running'
                ? 'Descobrindo produtos e gerando anuncios...'
                : status === 'done'
                ? 'Pipeline concluido com sucesso!'
                : status === 'error'
                ? 'Erro no pipeline. Tente novamente.'
                : (
                  <>
                    <Clock size={12} />
                    Roda automaticamente a cada 6 horas
                  </>
                )
              }
            </p>
          </div>
        </div>

        {/* Button */}
        <button
          onClick={onRun}
          disabled={status === 'running'}
          className={`px-6 py-3 rounded-xl font-semibold text-sm flex items-center gap-2 transition-all duration-300 ${
            status === 'running'
              ? 'bg-bg-glass text-text-muted cursor-not-allowed border border-border'
              : 'btn-primary'
          }`}
        >
          {status === 'running' ? (
            <>
              <Loader size={15} className="animate-spin" />
              <span>Processando...</span>
            </>
          ) : (
            <>
              <Play size={15} />
              <span>Rodar Agora</span>
            </>
          )}
        </button>
      </div>

      {/* Result */}
      {result && status === 'done' && (
        <div className="mt-4 pt-4 border-t border-success/10 flex items-center gap-6 text-sm animate-fade-in">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-success" />
            <span className="text-text-secondary">{result.products_found} produtos</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-accent" />
            <span className="text-text-secondary">{result.videos_generated} videos</span>
          </div>
          {result.errors?.length > 0 && (
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-red-400" />
              <span className="text-red-400/70">{result.errors.length} erros</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
