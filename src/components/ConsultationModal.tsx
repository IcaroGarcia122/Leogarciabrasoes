import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2 } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/works';
import { CrownedLionEmblem, WhatsAppGoldIcon } from './HeraldicOrnaments';

interface ConsultationModalProps {
  isOpen: boolean;
  initialReference?: string;
  onClose: () => void;
}

export function ConsultationModal({
  isOpen,
  initialReference = '',
  onClose,
}: ConsultationModalProps) {
  const [surname, setSurname] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [prepared, setPrepared] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setPrepared(false);
      setError('');
      if (initialReference) {
        setNotes(`Referência visual: ${initialReference}`);
      }
    }
  }, [isOpen, initialReference]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const whatsappHref = buildWhatsAppUrl(surname, notes);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!surname.trim()) {
      setError('Por favor, informe ao menos um sobrenome para a pesquisa heráldica.');
      return;
    }
    setError('');
    setPrepared(true);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-50 bg-[#090503]/92 backdrop-blur-md flex items-center justify-center p-4"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label="Solicitar pesquisa heráldica"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-lg bg-[#140C07] border border-[#B58A3B]/50 p-6 sm:p-9 shadow-[0_32px_90px_rgba(0,0,0,0.9)]"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="absolute top-4 right-4 w-9 h-9 inline-flex items-center justify-center text-[#E5D4B2]/80 hover:text-[#D8B66A] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col items-center text-center mb-6">
            <CrownedLionEmblem className="w-12 h-12 mb-3" />
            <p className="font-display text-[11px] tracking-[0.22em] uppercase text-[#B58A3B]">
              Ateliê Léo Garcia Brasões
            </p>
            <h3 className="font-display text-2xl text-[#F2E8D4] mt-1.5">
              Solicitar Pesquisa Heráldica
            </h3>
            <p className="text-sm text-[#E5D4B2]/80 mt-2 max-w-[38ch]">
              Informe o sobrenome da sua família para iniciarmos o atendimento
              personalizado pelo WhatsApp.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="family-surname"
                className="block font-display text-xs tracking-[0.14em] uppercase text-[#D8B66A] mb-2"
              >
                Sobrenome da Família
              </label>
              <input
                id="family-surname"
                type="text"
                value={surname}
                onChange={(e) => {
                  setSurname(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Ex.: Gonçalves, Meireles, Oliveira..."
                className="w-full px-4 py-3 bg-[#100A06] border border-[#B58A3B]/40 text-[#F2E8D4] placeholder:text-[#E5D4B2]/40 text-sm focus:outline-none focus:border-[#D8B66A] transition-colors"
              />
              {error && (
                <p className="mt-1.5 text-xs text-[#D8B66A]" role="alert">
                  {error}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="family-notes"
                className="block font-display text-xs tracking-[0.14em] uppercase text-[#D8B66A] mb-2"
              >
                Detalhes ou Ocasião (Opcional)
              </label>
              <textarea
                id="family-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ex.: Gostaria de saber sobre a origem do sobrenome e tamanhos disponíveis..."
                className="w-full px-4 py-3 bg-[#100A06] border border-[#B58A3B]/40 text-[#F2E8D4] placeholder:text-[#E5D4B2]/40 text-sm focus:outline-none focus:border-[#D8B66A] transition-colors resize-none"
              />
            </div>

            {!prepared ? (
              <div className="pt-2 flex flex-col gap-3">
                <button
                  type="submit"
                  className="gold-shimmer-btn w-full inline-flex items-center justify-center gap-3 px-6 py-3.5 bg-gradient-to-r from-[#B58A3B] via-[#D8B66A] to-[#B58A3B] text-[#100A06] font-display font-semibold text-sm tracking-[0.08em] uppercase cursor-pointer"
                >
                  <WhatsAppGoldIcon className="w-4 h-4" />
                  <span>Preparar mensagem no WhatsApp</span>
                </button>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-center text-xs text-[#E5D4B2]/70 hover:text-[#D8B66A] underline underline-offset-4 py-1"
                >
                  Ir direto para o WhatsApp sem preencher
                </a>
              </div>
            ) : (
              <div className="pt-2 space-y-4">
                <div className="p-4 border border-[#B58A3B]/40 bg-[#100A06]/90 text-left flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#D8B66A] shrink-0 mt-0.5" />
                  <div className="text-xs text-[#E5D4B2]/90 leading-relaxed">
                    <p className="font-display text-[#F2E8D4] tracking-[0.06em] uppercase mb-1">
                      Solicitação pronta para envio
                    </p>
                    <p>
                      Pesquisa preparada para a família{' '}
                      <strong className="text-[#D8B66A]">{surname}</strong>.
                      Clique abaixo para abrir o WhatsApp com sua mensagem
                      preenchida.
                    </p>
                  </div>
                </div>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gold-shimmer-btn w-full inline-flex items-center justify-center gap-3 px-6 py-3.5 bg-gradient-to-r from-[#B58A3B] via-[#D8B66A] to-[#B58A3B] text-[#100A06] font-display font-semibold text-sm tracking-[0.08em] uppercase"
                >
                  <WhatsAppGoldIcon className="w-4 h-4" />
                  <span>Abrir WhatsApp Agora</span>
                </a>
              </div>
            )}
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
