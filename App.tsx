import React, { useState } from 'react';
import { MessageCircle, Info, Phone, MapPin, Instagram, Mail, Check, Rocket, Star } from 'lucide-react';
import { LinkButton } from './components/LinkButton';
import { Modal } from './components/Modal';
import { NUTRI_INFO } from './constants';

const App: React.FC = () => {
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  const [isSalesModalOpen, setIsSalesModalOpen] = useState(false);

  // Função única para abrir o modal de vendas em todos os botões (exceto o de info e fale comigo)
  const handleSalesAction = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    setIsSalesModalOpen(true);
  };

  return (
    <div className="h-[100dvh] w-full bg-slate-50 flex flex-col items-center overflow-hidden">
      
      {/* Upper Area: Cover & Profile */}
      <div className="relative w-full h-[35%] shrink-0">
        {/* Cover Image */}
        <div className="w-full h-full overflow-hidden">
          <img 
            src={NUTRI_INFO.coverImage} 
            alt="Capa" 
            className="w-full h-full object-cover object-center brightness-[0.85]"
          />
        </div>
        
        {/* Profile Image - Absolute positioned to overlap */}
        <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 z-10">
          <div className="p-1.5 bg-white rounded-full shadow-lg">
            <img 
              src={NUTRI_INFO.profileImage} 
              alt={NUTRI_INFO.name} 
              className="w-32 h-32 rounded-full object-cover border-4 border-brand-100"
            />
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 w-full max-w-md px-6 pt-20 pb-6 flex flex-col justify-between items-center relative z-0">
        
        {/* Header Text */}
        <div className="text-center space-y-2 mb-4">
          <h1 className="text-2xl font-bold text-gray-800 tracking-tight">
            {NUTRI_INFO.name}
          </h1>
          <p className="text-brand-600 font-medium text-sm uppercase tracking-wider">
            {NUTRI_INFO.title}
          </p>
        </div>

        {/* Action Buttons Stack */}
        <div className="w-full space-y-4 flex-1 flex flex-col justify-center max-h-[400px]">
          
          {/* Botão com Link do Typebot */}
          <LinkButton 
            label="Fale comigo" 
            icon={MessageCircle} 
            onClick={() => window.open('https://typebot.co/meu-typebot-70inous', '_blank')} 
            variant="primary" 
            pulse={true}
          />
          
          {/* Botão Info */}
          <LinkButton 
            label="Conheça meu trabalho" 
            icon={Info} 
            onClick={() => setIsInfoModalOpen(true)} 
            variant="secondary" 
          />
          
          {/* Botões com Modal de Vendas */}
          <div className="grid grid-cols-2 gap-4">
            <LinkButton 
              label="Ligar" 
              icon={Phone} 
              onClick={() => handleSalesAction()} 
              variant="secondary"
              className="!px-2" 
            />
            <LinkButton 
              label="Localização" 
              icon={MapPin} 
              onClick={() => handleSalesAction()} 
              variant="secondary"
              className="!px-2"
            />
          </div>
        </div>

        {/* Footer / Socials (Small) */}
        <div className="mt-4 flex gap-6 text-gray-400">
           <button onClick={handleSalesAction} className="hover:text-brand-500 transition-colors"><Instagram size={24} /></button>
           <button onClick={handleSalesAction} className="hover:text-brand-500 transition-colors"><Mail size={24} /></button>
        </div>
      </div>

      {/* Modal 1: Info Nutricionista (Original) */}
      <Modal 
        isOpen={isInfoModalOpen} 
        onClose={() => setIsInfoModalOpen(false)}
        title="Sobre meu Método"
      >
        <div className="space-y-4 text-justify">
          <p>
            Olá! Sou a <strong>{NUTRI_INFO.name}</strong>.
          </p>
          <p>
            {NUTRI_INFO.description}
          </p>
          <p>
            Meu acompanhamento inclui:
          </p>
          <div className="bg-brand-50 p-4 rounded-2xl border border-brand-100/50">
            <ul className="space-y-3 text-sm text-gray-700">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 p-1 bg-brand-100 text-brand-600 rounded-full shrink-0 flex items-center justify-center w-5 h-5">
                  <Check size={12} strokeWidth={3} />
                </span>
                <span>Plano alimentar personalizado</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 p-1 bg-brand-100 text-brand-600 rounded-full shrink-0 flex items-center justify-center w-5 h-5">
                  <Check size={12} strokeWidth={3} />
                </span>
                <span>Suporte diário via WhatsApp</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 p-1 bg-brand-100 text-brand-600 rounded-full shrink-0 flex items-center justify-center w-5 h-5">
                  <Check size={12} strokeWidth={3} />
                </span>
                <span>Material de apoio e receitas</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 p-1 bg-brand-100 text-brand-600 rounded-full shrink-0 flex items-center justify-center w-5 h-5">
                  <Check size={12} strokeWidth={3} />
                </span>
                <span>Avaliação de bioimpedância</span>
              </li>
            </ul>
          </div>
          <p className="font-medium text-brand-600 text-center mt-2">
            Vamos juntos alcançar sua melhor versão?
          </p>
        </div>
      </Modal>

      {/* Modal 2: Vendas (Novo) */}
      <Modal 
        isOpen={isSalesModalOpen} 
        onClose={() => setIsSalesModalOpen(false)}
        title="Gostou deste site?"
      >
        <div className="space-y-5 text-center">
          <div className="flex justify-center mb-2">
            <div className="bg-yellow-100 p-3 rounded-full">
              <Star className="text-yellow-600" size={32} fill="currentColor" />
            </div>
          </div>
          
          <h2 className="text-xl font-bold text-slate-800">
            Tenha um site profissional!
          </h2>
          
          <p className="text-slate-600">
            Esse é um site modelo desenvolvido exclusivamente por <br/>
            <span className="font-bold text-slate-900">Jhonny Alves</span>, dono da Empresa <span className="font-bold text-brand-600">LeadHouse</span>.
          </p>
          
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-sm text-slate-500 mb-1">Investimento único de apenas:</p>
            <p className="text-3xl font-bold text-brand-600">R$ 100,00</p>
          </div>

          <div className="flex items-center justify-center gap-2 text-sm font-medium text-slate-700 bg-blue-50 p-3 rounded-lg border border-blue-100">
            <Rocket size={18} className="text-blue-500" />
            <span>Inclui Robô de atendimento automático!</span>
          </div>

          <p className="text-xs text-slate-400 mt-2">
            Entre em contato com a LeadHouse para garantir o seu.
          </p>
        </div>
      </Modal>

    </div>
  );
};

export default App;