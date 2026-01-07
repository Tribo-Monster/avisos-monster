import { useState } from 'react';
import { Send, Image, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { sendWebhook } from '../services/webhookService';

type AvisoFormProps = {
  onAvisoCreated: () => void;
};

export function AvisoForm({ onAvisoCreated }: AvisoFormProps) {
  const [texto, setTexto] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!texto.trim()) {
      alert('Por favor, insira o texto do aviso');
      return;
    }

    setIsLoading(true);

    try {
      const tipo = selectedFile ? 'midia' : 'text';
      let midiaUrl: string | undefined;
      let midiaBase64: string | undefined;

      if (selectedFile) {
        const fileExt = selectedFile.name.split('.').pop();
        const fileName = `${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;

        const { data: uploadData, error: uploadError } = await supabase.storage
          .from('avisos-media')
          .upload(fileName, selectedFile);

        if (uploadError) throw uploadError;

        const { data: { publicUrl } } = supabase.storage
          .from('avisos-media')
          .getPublicUrl(uploadData.path);

        midiaUrl = publicUrl;

        if (previewUrl) {
          midiaBase64 = previewUrl.split(',')[1];
        }
      }

      const { data: aviso, error: insertError } = await supabase
        .from('avisos')
        .insert({
          tipo,
          texto,
          midia_url: midiaUrl,
        })
        .select()
        .single();

      if (insertError) throw insertError;

      const webhookPayload = {
        id: aviso.id,
        tipo,
        texto,
        ...(midiaUrl && { midia: midiaUrl }),
      };

      await sendWebhook(webhookPayload);

      setTexto('');
      setSelectedFile(null);
      setPreviewUrl(null);
      onAvisoCreated();

      alert('Aviso enviado com sucesso!');
    } catch (error) {
      console.error('Error:', error);
      alert('Erro ao criar aviso');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-6 space-y-4">
      <div>
        <label htmlFor="texto" className="block text-sm font-medium text-gray-700 mb-2">
          Texto do Aviso
        </label>
        <textarea
          id="texto"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          rows={4}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#aa5cf8] focus:border-transparent resize-none"
          placeholder="Digite o texto do aviso aqui..."
        />
      </div>

      {previewUrl && (
        <div className="relative">
          <img
            src={previewUrl}
            alt="Preview"
            className="w-full h-48 object-cover rounded-lg"
          />
          <button
            type="button"
            onClick={removeFile}
            className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-600 transition"
          >
            Remover
          </button>
        </div>
      )}

      <div className="flex gap-3">
        <label className="flex-1">
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
            disabled={isLoading}
          />
          <div className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 text-gray-700 rounded-lg cursor-pointer hover:bg-gray-200 transition">
            <Image size={20} />
            <span className="text-sm font-medium">
              {selectedFile ? selectedFile.name : 'Adicionar Mídia'}
            </span>
          </div>
        </label>

        <button
          type="submit"
          disabled={isLoading}
          className="flex items-center justify-center gap-2 px-6 py-3 bg-[#aa5cf8] text-white rounded-lg hover:bg-[#9547e0] transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <Loader2 size={20} className="animate-spin" />
              <span className="text-sm font-medium">Enviando...</span>
            </>
          ) : (
            <>
              <Send size={20} />
              <span className="text-sm font-medium">Enviar Aviso</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
