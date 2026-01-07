import { useEffect, useState } from 'react';
import { FileText, Image } from 'lucide-react';
import { supabase, type Aviso } from '../lib/supabase';

export function AvisosList() {
  const [avisos, setAvisos] = useState<Aviso[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadAvisos();
  }, []);

  const loadAvisos = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('avisos')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setAvisos(data || []);
    } catch (error) {
      console.error('Error loading avisos:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#aa5cf8]"></div>
        </div>
      </div>
    );
  }

  if (avisos.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <p className="text-center text-gray-500 py-12">Nenhum aviso enviado ainda</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Avisos Enviados</h2>
      <div className="space-y-4">
        {avisos.map((aviso) => (
          <div
            key={aviso.id}
            className="border border-gray-200 rounded-lg p-4 hover:border-[#aa5cf8] transition"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  {aviso.tipo === 'text' ? (
                    <FileText size={18} className="text-gray-600" />
                  ) : (
                    <Image size={18} className="text-gray-600" />
                  )}
                  <span className="text-xs font-medium text-gray-500 uppercase">
                    {aviso.tipo}
                  </span>
                  <span className="text-xs text-gray-400">•</span>
                  <span className="text-xs text-gray-500">
                    {formatDate(aviso.created_at)}
                  </span>
                </div>

                <p className="text-gray-800 mb-3">{aviso.texto}</p>

                {aviso.midia_url && (
                  <img
                    src={aviso.midia_url}
                    alt="Mídia do aviso"
                    className="w-full max-w-md h-40 object-cover rounded-lg"
                  />
                )}
              </div>

              <div className="flex-shrink-0">
                <span className="text-xs text-gray-400 font-mono">
                  ID: {aviso.id.slice(0, 8)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
