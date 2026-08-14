import React, { useState } from 'react';
import { X, Crosshair, Zap, ShieldCheck, Sliders, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { AppConfig } from '../types';

interface InteractivePanelModalProps {
  config: AppConfig;
  isOpen: boolean;
  onClose: () => void;
  onConfirmRedirect: () => void;
}

export const InteractivePanelModal: React.FC<InteractivePanelModalProps> = ({
  config,
  isOpen,
  onClose,
  onConfirmRedirect,
}) => {
  const [generalSensi, setGeneralSensi] = useState(98);
  const [redDot, setRedDot] = useState(94);
  const [scope2x, setScope2x] = useState(91);
  const [scope4x, setScope4x] = useState(86);
  const [antiRecoil, setAntiRecoil] = useState(true);
  const [touchOptimization, setTouchOptimization] = useState(true);
  const [headshotAssist, setHeadshotAssist] = useState(true);
  const [activeTab, setActiveTab] = useState<'sensi' | 'test'>('sensi');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3.5 sm:p-4 animate-pop-in">
      <div className="bg-[#111114] border border-[#2b2b36] rounded-2xl w-full max-w-lg max-h-[92vh] overflow-y-auto no-scrollbar shadow-2xl flex flex-col">
        {/* Header */}
        <div className="sticky top-0 bg-[#111114]/95 backdrop-blur-md px-5 py-4 border-b border-[#22222d] flex items-center justify-between z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white shadow-md">
              <Crosshair className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-white text-sm flex items-center gap-1.5">
                Painel VIP Noskill Sensi
                <span className="bg-emerald-500/20 text-emerald-400 text-[10px] px-1.5 py-0.5 rounded font-mono font-bold">
                  SIMULADOR
                </span>
              </h2>
              <p className="text-[11px] text-neutral-400">Calibrador Anti-Recoil & Auxiliar de Mira</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-neutral-400 hover:text-white rounded-full hover:bg-neutral-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switch */}
        <div className="px-5 pt-3 flex gap-2 border-b border-[#22222d]">
          <button
            onClick={() => setActiveTab('sensi')}
            className={`pb-2.5 px-3 text-xs font-semibold flex items-center gap-1.5 border-b-2 transition-all ${
              activeTab === 'sensi'
                ? 'border-[#3797F0] text-[#3797F0]'
                : 'border-transparent text-neutral-400 hover:text-neutral-200'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Ajuste de Mira</span>
          </button>
          <button
            onClick={() => setActiveTab('test')}
            className={`pb-2.5 px-3 text-xs font-semibold flex items-center gap-1.5 border-b-2 transition-all ${
              activeTab === 'test'
                ? 'border-[#3797F0] text-[#3797F0]'
                : 'border-transparent text-neutral-400 hover:text-neutral-200'
            }`}
          >
            <Crosshair className="w-3.5 h-3.5" />
            <span>Teste de Precisão</span>
          </button>
        </div>

        <div className="p-5 space-y-4">
          {activeTab === 'sensi' ? (
            <>
              {/* Sliders */}
              <div className="bg-[#18181f] p-4 rounded-xl border border-[#282836] space-y-3.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-neutral-200 font-medium">Geral (Movimentação)</span>
                  <span className="font-mono text-blue-400 font-bold">{generalSensi}%</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="100"
                  value={generalSensi}
                  onChange={(e) => setGeneralSensi(Number(e.target.value))}
                  className="w-full accent-[#3797F0] cursor-pointer h-1.5 bg-neutral-700 rounded-lg"
                />

                <div className="flex justify-between items-center text-xs pt-1">
                  <span className="text-neutral-200 font-medium">Red Dot (Ponto Vermelho)</span>
                  <span className="font-mono text-blue-400 font-bold">{redDot}%</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="100"
                  value={redDot}
                  onChange={(e) => setRedDot(Number(e.target.value))}
                  className="w-full accent-[#3797F0] cursor-pointer h-1.5 bg-neutral-700 rounded-lg"
                />

                <div className="flex justify-between items-center text-xs pt-1">
                  <span className="text-neutral-200 font-medium">Mira 2X (Média Distância)</span>
                  <span className="font-mono text-blue-400 font-bold">{scope2x}%</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="100"
                  value={scope2x}
                  onChange={(e) => setScope2x(Number(e.target.value))}
                  className="w-full accent-[#3797F0] cursor-pointer h-1.5 bg-neutral-700 rounded-lg"
                />

                <div className="flex justify-between items-center text-xs pt-1">
                  <span className="text-neutral-200 font-medium">Mira 4X (Longa Distância)</span>
                  <span className="font-mono text-blue-400 font-bold">{scope4x}%</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="100"
                  value={scope4x}
                  onChange={(e) => setScope4x(Number(e.target.value))}
                  className="w-full accent-[#3797F0] cursor-pointer h-1.5 bg-neutral-700 rounded-lg"
                />
              </div>

              {/* Toggles */}
              <div className="space-y-2.5">
                <div
                  onClick={() => setAntiRecoil(!antiRecoil)}
                  className="flex items-center justify-between p-3 rounded-xl bg-[#18181f] border border-[#282836] cursor-pointer hover:border-neutral-600 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <div>
                      <div className="text-xs font-semibold text-white">Estabilizador Anti-Recoil</div>
                      <div className="text-[11px] text-neutral-400">Elimina a tremedeira da mira</div>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={antiRecoil}
                    onChange={() => {}}
                    className="accent-blue-500 w-4 h-4 rounded"
                  />
                </div>

                <div
                  onClick={() => setTouchOptimization(!touchOptimization)}
                  className="flex items-center justify-between p-3 rounded-xl bg-[#18181f] border border-[#282836] cursor-pointer hover:border-neutral-600 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <Zap className="w-4 h-4 text-amber-400" />
                    <div>
                      <div className="text-xs font-semibold text-white">Otimização Touch Response (0ms)</div>
                      <div className="text-[11px] text-neutral-400">Diminui atraso do clique e puxada</div>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={touchOptimization}
                    onChange={() => {}}
                    className="accent-blue-500 w-4 h-4 rounded"
                  />
                </div>

                <div
                  onClick={() => setHeadshotAssist(!headshotAssist)}
                  className="flex items-center justify-between p-3 rounded-xl bg-[#18181f] border border-[#282836] cursor-pointer hover:border-neutral-600 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <Crosshair className="w-4 h-4 text-red-400" />
                    <div>
                      <div className="text-xs font-semibold text-white">Headshot Magnet Helper</div>
                      <div className="text-[11px] text-neutral-400">Foco automático na altura da cabeça</div>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={headshotAssist}
                    onChange={() => {}}
                    className="accent-blue-500 w-4 h-4 rounded"
                  />
                </div>
              </div>
            </>
          ) : (
            <div className="bg-[#18181f] p-6 rounded-xl border border-[#282836] flex flex-col items-center justify-center text-center py-10">
              <div className="relative w-36 h-36 border-2 border-dashed border-red-500/50 rounded-full flex items-center justify-center animate-pulse">
                <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center text-red-500">
                  <Crosshair className="w-8 h-8 text-red-400 animate-spin" style={{ animationDuration: '6s' }} />
                </div>
                <div className="absolute top-2 text-[10px] font-mono text-emerald-400 font-bold bg-black/60 px-2 py-0.5 rounded">
                  HEADSHOT 99.4%
                </div>
              </div>
              <p className="text-xs text-neutral-300 mt-4 max-w-xs">
                Mira travada no alvo com suavização calibrada para{' '}
                <strong className="text-blue-400">{generalSensi} DPI</strong>.
              </p>
              <div className="flex items-center gap-2 mt-3 text-xs text-emerald-400 font-medium">
                <CheckCircle2 className="w-4 h-4" /> 100% Anti-Ban | Seguro para Campeonatos
              </div>
            </div>
          )}

          {/* CTA Button */}
          <div className="pt-2">
            <button
              onClick={onConfirmRedirect}
              className="w-full bg-gradient-to-r from-[#3797F0] via-blue-600 to-indigo-600 hover:brightness-110 active:scale-[0.98] text-white font-bold py-3.5 px-4 rounded-xl text-sm transition-all shadow-xl shadow-blue-500/20 flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>OBTER ACESSO COMPLETO AO NOSKILL</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-[11px] text-center text-neutral-400 mt-2">
              Liberação imediata no seu celular Android ou iOS.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
