import React, { useState, useEffect } from 'react';
import {
  Shield, Sparkles, BookOpen, Compass, Feather, PenTool, Layout, Eye,
  Menu as MenuIcon, X, Phone, Mail, MapPin, CheckCircle, Instagram, Linkedin,
  Globe, Scale, Handshake, UserCheck, Lightbulb, FileText, ChevronRight,
  Zap, Award, Database, Cpu, Cookie, Terminal, Music, ZapOff, Users, Target,
  MousePointer2, CreditCard, Wallet, Smartphone, Landmark, ArrowRightLeft,
  User, Briefcase, Info, Youtube, Facebook, MessageCircle, Store, Mic,
  ShieldCheck, Undo2, ScrollText, FileWarning, Building2
} from 'lucide-react';

/**
 * LUNARA FLORENCE - ECOSSISTEMA DIGITAL DEFINITIVO (MASTER REPOSITORY)
 * -------------------------------------------------------------------
 * Design: Matte Glassmorphism Nude & Editorial White/80.
 * Refinamentos: E-mail e Morada sincronizados (10px, Gray-400).
 * Footer: Remoção do ícone de podcast abaixo do copyright; alinhamento preservado.
 * Compliance: Legislação Portuguesa (DL 24/2014 & RGPD).
 */

const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isLegalModalOpen, setIsLegalModalOpen] = useState(false);
  const [legalTab, setLegalTab] = useState('empresa');
  const [showCookies, setShowCookies] = useState(true);

  const [activeHeroTab, setActiveHeroTab] = useState(0);
  const [activePhilosophyTab, setActivePhilosophyTab] = useState(0);
  const [activeTechTab, setActiveTechTab] = useState(0);

  // Componente PayPal Otimizado (Double-P)
  const PaypalIcon = ({ size = 24, ...props }) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M5.5 4h7c2.5 0 4.5 1.5 4.5 4s-2 4-4.5 4H8.5l-1.5 9" />
      <path d="M9.5 8h7c2.5 0 4.5 1.5 4.5 4s-2 4-4.5 4H12.5l-1.5 9" />
    </svg>
  );

  const philosophyData = [
    { title: "Arquiteta do Silêncio", icon: <Feather size={32} />, content: "O valor da Lunara Florence não se expressa na retórica rápida, mas na escrita profunda, no silêncio da análise e na densidade estratégica que precede a execução técnica." },
    { title: "Escrita como Arma", icon: <PenTool size={32} />, content: "A clareza é uma forma de cuidado. Derramamo-nos na escrita porque a criatividade exige ausência de ruído para se tornar autoridade." },
    { title: "Impacto Intencional", icon: <Zap size={32} />, content: "Cada linha de código e elemento interativo é desenhado para ecoar. Se o conteúdo não for intencional ao ponto de gerar referência, ele não é entregue." },
    { title: "Intelecto como Ativo", icon: <Cpu size={32} />, content: "Cobramos exclusivamente pelo capital intelectual: criatividade, UX e programação estratégica. A infraestrutura é suporte de manutenção." }
  ];

  const pillars = [
    { id: 'transformacao', title: "Intervenção Imediata", icon: <Zap size={24} />, desc: "Entrega de clareza cognitiva logo na primeira sessão.", detail: "A nossa metodologia abdica da espera por ciclos prolongados. A sessão inicial dissolve bloqueios cognitivos e operacionais em menos de 60 minutos." },
    { id: 'foco', title: "Foco Estrutural", icon: <Target size={24} />, desc: "Ações práticas alinhadas ao seu posicionamento.", detail: "Eliminamos a redundância operacional. Identificamos as ações prioritárias que asseguram retorno sobre o esforço." },
    { id: 'humano', title: "Alta Proximidade", icon: <Users size={24} />, desc: "Acompanhamento pautado pela empatia estratégica.", detail: "Reconhecemos o indivíduo por trás da marca, endereçando a fadiga do decisor." },
    { id: 'autoral', title: "Método Autoral", icon: <PenTool size={24} />, desc: "Recusa de modelos genéricos pela intuição pura.", detail: "Cada intervenção recorre a uma matriz de intuição fundamentada em anos de experiência." },
    { id: 'consistente', title: "Impacto Mensurável", icon: <ArrowRightLeft size={24} />, desc: "Otimização de faturação através de processos ágeis.", detail: "A otimização surge como consequência de uma marca com soberania." }
  ];

  const technologies = [
    "Aether Intelligence Suite", "Orion Creative Cloud", "NovaCode Framework",
    "Bloom Studio", "LunaSite Builder", "FrameOne", "Spectra AI Core"
  ];

  const legalContent = {
    empresa: {
      title: "Soberania Corporativa",
      icon: <Building2 size={32} />,
      details: [
        { label: "Designação Social", value: "Aleyda Figueira Unipessoal LDA" },
        { label: "NIPC / Identificação Fiscal", value: "518009505" },
        { label: "Localização", value: "Viseu, Portugal (brevemente)" },
        { label: "Contacto Institucional", value: "essencianobre.bylunaraflorence@gmail.com" }
      ]
    },
    privacidade: { title: "Proteção de Dados (RGPD)", icon: <ShieldCheck size={32} />, text: "Nos termos do Regulamento (UE) 2016/679, a Lunara Florence garante o tratamento confidencial dos seus dados estratégicos." },
    reembolso: { title: "Política de Reembolso", icon: <Undo2 size={32} />, text: "De acordo com o Decreto-Lei n.º 24/2014, o fornecimento de ativos intelectuais digitais impede o direito de livre resolução após a execução." },
    termos: { title: "Termos e Condições", icon: <ScrollText size={32} />, text: "A janela de validação do ativo intelectual é de 24 horas consecutivas sob o regime de Coautoria." }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveHeroTab(p => (p + 1) % 3);
      setActivePhilosophyTab(p => (p + 1) % philosophyData.length);
      setActiveTechTab(p => (p + 1) % technologies.length);
    }, 6000);
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => {
      clearInterval(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [philosophyData.length, technologies.length]);

  const openLegal = (tab) => {
    setLegalTab(tab);
    setIsLegalModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const openModal = (item) => {
    setSelectedItem(item);
    document.body.style.overflow = 'hidden';
  }

  const closeModal = () => {
    setSelectedItem(null);
    setIsLegalModalOpen(false);
    document.body.style.overflow = 'auto';
  };

  return (
    <div className="min-h-screen font-sans font-normal text-[#1a1a1a] bg-[#f5f5f7] selection:bg-[#bcaaa4] selection:text-white overflow-x-hidden relative">

      {/* AMBIENTE IMERSIVO BACKGROUND */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="fixed inset-0 opacity-[0.03] hero-gradient"></div>
        <div className="fixed inset-0 opacity-[0.05]" style={{backgroundImage: 'radial-gradient(#bcaaa4 0.5px, transparent 0.5px)', backgroundSize: '50px 50px'}}></div>
      </div>

      {/* HEADER FIXO */}
      <nav className={`fixed top-0 w-full z-[1000] px-6 md:px-12 transition-all duration-1000 flex justify-between items-center mix-blend-difference text-white ${isScrolled ? 'py-5' : 'py-10'}`}>
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <span className="text-[10px] tracking-[0.4em] uppercase font-light">Lunara Florence</span>
        </div>
        <div className="hidden lg:flex gap-10 text-[9px] tracking-[0.3em] uppercase font-semibold">
            <a href="#metodo" className="hover:opacity-50 transition-all">Método</a>
            <a href="#biografia" className="hover:opacity-50 transition-all">A Mente</a>
            <a href="#serviços" className="hover:opacity-50 transition-all">Serviços</a>
            <a href="#tecnologias" className="hover:opacity-50 transition-all">Tecnologias</a>
        </div>
        <div className="text-[9px] tracking-[0.2em] uppercase cursor-pointer hover:opacity-50 transition-all font-bold" onClick={() => setIsMenuOpen(true)}>Menu</div>
      </nav>

      {/* MENU OVERLAY (PALETA COOKIES White/80) */}
      <div className={`fixed inset-0 z-[1100] bg-black/20 backdrop-blur-sm flex items-center justify-center p-6 transition-all duration-700 ${isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div className={`max-w-md w-full bg-white/80 backdrop-blur-3xl border border-white shadow-2xl rounded-[3.5rem] p-12 md:p-16 relative transition-all duration-700 transform ${isMenuOpen ? 'scale-100' : 'scale-95'}`}>
            <button onClick={() => setIsMenuOpen(false)} className="absolute top-8 right-8 w-10 h-10 bg-[#bcaaa4] rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform shadow-lg"><X size={20} /></button>
            <div className="flex flex-col gap-6 pt-10 text-center">
                {['MANIFESTO', 'FILOSOFIA', 'SERVIÇOS', 'TECNOLOGIAS', 'MÉTODO', 'CONTACTO'].map((item) => (
                    <a key={item} href={`#${item.toLowerCase().replace(' ', '')}`} onClick={() => setIsMenuOpen(false)} className="text-lg md:text-xl font-medium text-[#1a1a1a] uppercase tracking-[0.4em] hover:text-[#bcaaa4] transition-all">{item}</a>
                ))}
                <div className="w-12 h-px bg-[#bcaaa4]/20 mx-auto mt-12 mb-6"></div>
                <div className="flex justify-center gap-8 text-[#bcaaa4]">
                    <Instagram size={20} className="hover:text-[#1a1a1a] transition-colors cursor-pointer" />
                    <Mic size={20} className="hover:text-[#1a1a1a] transition-colors cursor-pointer" />
                    <Globe size={20} className="hover:text-[#1a1a1a] transition-colors cursor-pointer" />
                </div>
            </div>
        </div>
      </div>

      {/* HERO SECTION */}
      <header className="min-h-screen flex flex-col justify-center items-center text-center px-6 pt-20">
        <div className="max-w-4xl">
            <span className="section-tag mb-8">A Intelectualidade como Produto</span>
            <h1 className="hero-title mb-10 text-[#1a1a1a]">Metodologia Lunara<br /><span className="text-[0.4em] tracking-[0.2em] block mt-4 text-[#bcaaa4] font-light">Estratégia para Líderes Visionários</span></h1>
            <div className="w-20 h-[1px] bg-[#bcaaa4] mx-auto mb-12"></div>
            <div className="h-24 relative w-full flex justify-center items-center overflow-hidden mb-16">
              {["O sucesso não nasce no palco, nasce no processo silencioso.", "Transformamos clareza estratégica em autoridade inegociável.", "O detalhe é o código invisível que gera confiança imediata."].map((text, i) => (
                <p key={i} className={`absolute inset-0 transition-all duration-1000 text-gray-500 font-light text-sm md:text-lg tracking-widest ${activeHeroTab === i ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>"{text}"</p>
              ))}
            </div>
            <div className="mt-16"><button onClick={() => {
              const el = document.getElementById('metodo');
              el?.scrollIntoView({ behavior: 'smooth' });
            }} className="btn-luxury">Iniciar Imersão</button></div>
        </div>
      </header>

      {/* MÉTODO (PILARES) */}
      <section id="metodo" className="py-32 px-6 max-w-7xl mx-auto">
        <span className="section-tag text-center mb-20">Os Pilares da Excelência</span>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {pillars.map((pillar) => (
                <div key={pillar.id} className="crystal-glass p-10 rounded-[2.5rem] cursor-pointer hover:bg-white transition-all group relative overflow-hidden" onClick={() => openModal(pillar)}>
                    <div className="brilho-cristalino"></div>
                    <div className="text-[#bcaaa4] mb-6 relative z-10">{pillar.icon}</div>
                    <h4 className="font-bold text-[10px] uppercase tracking-widest mb-4 relative z-10">{pillar.title}</h4>
                    <p className="text-[11px] text-gray-500 leading-relaxed mb-6 relative z-10 font-light">{pillar.desc}</p>
                    <span className="text-[9px] uppercase tracking-widest text-[#bcaaa4] opacity-0 group-hover:opacity-100 transition-all relative z-10">+ detalhes</span>
                </div>
            ))}
        </div>
      </section>

      {/* BIOGRAFIA */}
      <section id="biografia" className="py-52 px-10 md:px-20 border-t border-white/50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-32 items-center">
            <div className="lg:col-span-5">
                <div className="crystal-glass aspect-[3/4] rounded-[3.5rem] flex flex-col items-center justify-center text-center space-y-8 relative overflow-hidden">
                    <div className="brilho-cristalino"></div>
                    <span className="text-[8px] tracking-[0.7em] uppercase text-[#bcaaa4] font-bold relative z-10">Património Intelectual</span>
                    <div className="w-10 h-px bg-[#bcaaa4] opacity-30 relative z-10"></div>
                    <h4 className="text-3xl font-light uppercase tracking-widest relative z-10">Lunara Florence</h4>
                    <p className="text-[7px] tracking-[0.4em] uppercase font-medium text-gray-400 leading-relaxed max-w-[200px] relative z-10">Brand Architect & Strategist</p>
                </div>
            </div>
            <div className="lg:col-span-7 space-y-12">
                <span className="section-tag">A Mente Brilhante</span>
                <h3 className="text-3xl md:text-5xl font-light uppercase tracking-[0.1em] leading-tight text-[#1a1a1a]">Soberania & <br /> Lógica de Alto Valor.</h3>
                <div className="space-y-8 text-gray-500 text-sm leading-loose tracking-widest text-justify font-light">
                    <p>Mente analítica que funde a neurociência à lógica comercial para transformar marcas em ativos de luxo.</p>
                </div>
            </div>
        </div>
      </section>

      {/* PROTOCOLO E OPERAÇÕES */}
      <section id="ecossistema-protocolo" className="py-40 px-6 max-w-7xl mx-auto border-t border-[#e2e8f0]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="crystal-glass p-16 rounded-[4rem] text-center relative overflow-hidden border border-white/50 shadow-sm">
                <div className="brilho-cristalino"></div>
                <span className="section-tag mb-8 relative z-10">Rigor de Negócio</span>
                <h3 className="text-2xl font-light uppercase tracking-widest mb-10 relative z-10 text-[#1a1a1a]">Protocolo 24 Horas</h3>
                <p className="text-xs text-gray-500 font-light leading-loose mb-12 italic relative z-10 text-justify text-fine font-light">A demonstração do ativo intelectual permanece ativa por exatamente 24h. Prorrogação mediante pagamento de 10% do valor da proposta.</p>
                <div className="flex justify-center gap-10 relative z-10">
                    <div className="text-center"><span className="block text-2xl font-light text-[#1a1a1a]">24H</span><span className="text-[7px] uppercase tracking-widest text-gray-400 font-bold">Acesso Livre</span></div>
                    <div className="text-center"><span className="block text-2xl font-light text-[#1a1a1a]">10%</span><span className="text-[7px] uppercase tracking-widest text-gray-400 font-bold">Prorrogação</span></div>
                </div>
            </div>
            <div className="text-center lg:text-left space-y-12">
                <span className="section-tag">Conformidade e Segurança</span>
                <h3 className="text-2xl font-light tracking-widest uppercase text-[#1a1a1a]">Operações Globais</h3>
                <div className="grid grid-cols-6 gap-4 items-center justify-items-center lg:justify-items-start">
                    <Wallet size={24} className="text-[#bcaaa4] opacity-40 hover:opacity-100 transition-opacity" title="Carteira Digital" />
                    <CreditCard size={24} className="text-[#bcaaa4] opacity-40 hover:opacity-100 transition-opacity" title="Cartões" />
                    <PaypalIcon size={24} className="text-[#bcaaa4] opacity-40 hover:opacity-100 transition-opacity" title="PayPal" />
                    <Smartphone size={24} className="text-[#bcaaa4] opacity-40 hover:opacity-100 transition-opacity" title="Mobile Pay" />
                    <Landmark size={24} className="text-[#bcaaa4] opacity-40 hover:opacity-100 transition-opacity" title="Multibanco" />
                    <Shield size={24} className="text-[#bcaaa4] opacity-40 hover:opacity-100 transition-opacity" title="SEPA" />
                </div>
            </div>
        </div>
      </section>

      {/* FOOTER MASTER REFINADO */}
      <footer id="contacto" className="pt-32 pb-12 px-6 md:px-16 lg:px-24 bg-white border-t border-white/60">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-24 mb-16 text-sm font-normal text-gray-400 leading-relaxed">

            {/* COLUNA 1: AUTORIDADE */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-8">
              <div className="flex items-center gap-4 text-[#1a1a1a]">
                <span className="serif text-3xl text-[#bcaaa4] font-bold">LF</span>
                <span className="text-2xl font-light tracking-widest uppercase leading-none">LUNARA FLORENCE</span>
              </div>
              <p className="max-w-xs uppercase text-[10px] tracking-[0.3em] leading-loose font-light text-center mx-auto md:mx-0">Arquiteta de Marcas & Strategist</p>

              <div className="grid grid-cols-6 gap-10 mt-12 text-[#bcaaa4] items-center w-full justify-items-center md:justify-items-start">
                <Instagram size={18} className="cursor-pointer hover:text-[#1a1a1a] transition-colors" />
                <Facebook size={18} className="cursor-pointer hover:text-[#1a1a1a] transition-colors" />
                <Youtube size={18} className="cursor-pointer hover:text-[#1a1a1a] transition-colors" />
                <MessageCircle size={18} className="cursor-pointer hover:text-[#1a1a1a] transition-colors" />
                <Store size={18} className="cursor-pointer hover:text-[#1a1a1a] transition-colors" />
                <Mic size={18} className="cursor-pointer hover:text-[#1a1a1a] transition-colors" />
              </div>
            </div>

            {/* COLUNA 2: CANAIS (ALINHAMENTO À ESQUERDA) */}
            <div className="space-y-12 flex flex-col items-start text-left">
              <div>
                <h5 className="text-[#1a1a1a] font-bold uppercase tracking-[0.5em] text-[10px] mb-8 opacity-30 uppercase">Canais de Autoridade</h5>
                <div className="space-y-6 font-light tracking-[0.1em]">
                    <div className="flex gap-5 items-center">
                      <Mail size={16} className="shrink-0 text-[#bcaaa4] opacity-60" />
                      <p className="text-gray-400 font-light tracking-widest text-[10px] uppercase">essencianobre.bylunaraflorence@gmail.com</p>
                    </div>
                    {/* Morada posicionada por cima do link do site para fluidez visual */}
                    <div className="flex gap-5 items-start">
                      <MapPin size={16} className="shrink-0 text-[#bcaaa4] opacity-60" />
                      <p className="text-[10px] uppercase tracking-widest leading-loose text-gray-400 font-light">Viseu, Portugal (brevemente)</p>
                    </div>
                    <div className="flex gap-5 items-center">
                      <Globe size={16} className="shrink-0 text-[#bcaaa4] opacity-60" />
                      <p className="text-[10px] tracking-widest uppercase text-gray-400 font-light">WWW.ANTESDACOLHEITA.ONLINE</p>
                    </div>
                </div>
              </div>
            </div>

            {/* COLUNA 3: MANIFESTO E LEGAL */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <h5 className="text-[#1a1a1a] font-bold uppercase tracking-[0.5em] text-[10px] mb-10 opacity-30 uppercase">O Manifesto Invisível</h5>
              <p className="text-[10px] uppercase text-gray-400 leading-relaxed text-justify mb-10 font-light">"O segredo que quase ninguém executa está no que sustenta o invisível antes do resultado aparecer."</p>

              <div className="flex justify-center md:justify-start gap-12 w-full pt-10 border-t border-gray-100 text-[#bcaaa4]">
                <button onClick={() => openLegal('privacidade')} title="Privacidade" className="hover:text-[#1a1a1a] transition-all"><ShieldCheck size={22} /></button>
                <button onClick={() => openLegal('reembolso')} title="Reembolso" className="hover:text-[#1a1a1a] transition-all"><Undo2 size={22} /></button>
                <button onClick={() => openLegal('termos')} title="Termos e Condições" className="hover:text-[#1a1a1a] transition-all"><ScrollText size={22} /></button>
                <a href="https://www.livroreclamacoes.pt/inicio/" target="_blank" rel="noopener noreferrer" title="Livro de Reclamações Online" className="hover:text-[#1a1a1a] transition-all"><FileWarning size={22} /></a>
                <button onClick={() => openLegal('empresa')} title="Dados da Empresa" className="hover:text-[#1a1a1a] transition-all"><Building2 size={22} /></button>
              </div>
            </div>
          </div>

          {/* BARRA DE COPYRIGHT FINAL CENTRALIZADA (ÍCONE PODCAST REMOVIDO ABAIXO) */}
          <div className="pt-8 border-t border-white/40 text-center">
            <p className="text-[9px] font-light uppercase tracking-[0.5em] text-[#bcaaa4]">©️ copyright Lunara Florence</p>
          </div>
        </div>
      </footer>

      {/* PORTAL INSTITUCIONAL & LEGAL (DINÂMICO) */}
      {isLegalModalOpen && (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center p-6 bg-black/10 backdrop-blur-xl transition-all" onClick={closeModal}>
            <div className="max-w-2xl w-full bg-white/80 border border-white shadow-2xl p-12 md:p-16 rounded-[3rem] relative overflow-hidden backdrop-blur-xl" onClick={e => e.stopPropagation()}>
                <div className="brilho-cristalino"></div>
                <button onClick={closeModal} className="absolute top-8 right-10 text-gray-400 text-3xl font-light hover:rotate-90 transition-all z-20">&times;</button>
                <div className="relative z-10 text-center">
                    <div className="w-16 h-16 bg-[#bcaaa4]/10 rounded-full flex items-center justify-center mb-8 mx-auto text-[#bcaaa4]">
                        {legalContent[legalTab].icon}
                    </div>
                    <span className="section-tag mb-4 uppercase">Informação Institucional & Legal</span>
                    <h3 className="text-2xl font-light uppercase tracking-widest text-[#1a1a1a] mb-12">{legalContent[legalTab].title}</h3>
                    <div className="space-y-8 font-light text-gray-500 text-xs md:text-sm tracking-wide leading-relaxed">
                        {legalTab === 'empresa' ? (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8 border-y border-[#e2e8f0]/50 text-left">
                              {legalContent.empresa.details.map((d, i) => (
                                <div key={i}>
                                  <p className="text-[8px] font-bold uppercase text-[#bcaaa4] mb-1">{d.label}</p>
                                  <p className="text-[#1a1a1a] font-medium uppercase tracking-tight">{d.value}</p>
                                </div>
                              ))}
                          </div>
                        ) : (
                          <div className="pt-8 border-t border-[#e2e8f0]/50 text-justify text-[#1a1a1a]/70">
                            <p className="font-light leading-loose">{legalContent[legalTab].text}</p>
                          </div>
                        )}
                        <button onClick={closeModal} className="btn-luxury w-full mt-10">Fechar Documento</button>
                    </div>
                </div>
            </div>
        </div>
      )}

      {/* COOKIES */}
      {showCookies && (
        <div className="fixed bottom-10 left-10 right-10 md:left-auto md:right-10 md:w-[450px] z-[2000]">
            <div className="bg-white/80 border border-white shadow-2xl p-12 text-center rounded-[3rem] relative overflow-hidden backdrop-blur-xl">
                <div className="brilho-cristalino"></div>
                <div className="w-16 h-16 bg-[#bcaaa4]/10 rounded-full flex items-center justify-center mx-auto mb-8 text-[#bcaaa4] relative z-10"><Cookie size={28} /></div>
                <h4 className="text-[10px] font-bold tracking-[0.5em] uppercase text-[#1a1a1a] mb-4 relative z-10">Soberania Digital</h4>
                <p className="text-[9px] text-gray-400 uppercase tracking-widest leading-relaxed mb-10 text-center relative z-10 font-light">Utilizamos protocolos exclusivos para garantir a integridade da sua jornada imersiva.</p>
                <div className="flex flex-col gap-3 relative z-10 text-center">
                  <button onClick={() => setShowCookies(false)} className="w-full btn-luxury">Aceitar Protocolos</button>
                  <button onClick={() => setShowCookies(false)} className="text-[8px] tracking-[0.3em] uppercase opacity-30 hover:opacity-100 transition-all py-2 font-bold text-[#1a1a1a] mx-auto">Recusar</button>
                </div>
            </div>
        </div>
      )}

      {/* MODAL SERVIÇOS DETALHADO */}
      {selectedItem && !isLegalModalOpen && (
        <div className="fixed inset-0 z-[1500] flex items-center justify-center p-6 bg-white/40 backdrop-blur-3xl transition-all" onClick={closeModal}>
          <div className="max-w-2xl w-full bg-white/90 border border-[#e2e8f0] p-16 rounded-[3.5rem] relative shadow-2xl" onClick={e => e.stopPropagation()}>
            <button onClick={closeModal} className="absolute top-8 right-10 text-gray-300 text-3xl font-light hover:rotate-90 transition-all">&times;</button>
            <div className="flex items-center gap-6 mb-10">
              <div className="text-[#bcaaa4]">{selectedItem.icon}</div>
              <div><span className="text-[8px] font-bold uppercase tracking-[0.3em] text-[#bcaaa4]">Princípio Lunara</span><h3 className="text-2xl font-light uppercase tracking-widest text-[#1a1a1a]">{selectedItem.title}</h3></div>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed tracking-wide mb-12 font-light text-justify text-fine">{selectedItem.detail || selectedItem.content}</p>
            <button className="btn-luxury w-full" onClick={() => window.open('https://wa.me/351934344924', '_blank')}>Agendar Intervenção</button>
          </div>
        </div>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@100;200;300;400;500;600;700&display=swap');
        body { font-family: 'Montserrat', sans-serif; font-style: normal !important; }
        html { scroll-behavior: smooth; }
        .hero-gradient { background: radial-gradient(circle at top right, #fdf5f2 0%, #f5f5f7 100%); }
        .hero-title { letter-spacing: 0.4em; text-transform: uppercase; font-weight: 100; font-size: clamp(1.8rem, 5vw, 3rem); line-height: 1.2; }
        .shimmer-tech { background: linear-gradient(90deg, #e2e8f0 0%, #bcaaa4 45%, #ffffff 50%, #bcaaa4 55%, #e2e8f0 100%); background-size: 200% auto; -webkit-background-clip: text; -webkit-text-fill-color: transparent; animation: shimmer 5s linear infinite; }
        .orb { position: absolute; border-radius: 50% !important; filter: blur(140px); animation: float 40s infinite ease-in-out alternate; pointer-events: none; mix-blend-mode: multiply; }
        .orb-1 { width: 60vw; height: 60vw; background: rgba(215, 204, 200, 0.2); top: -10%; right: -10%; }
        .orb-2 { width: 50vw; height: 50vw; background: rgba(253, 245, 242, 0.3); bottom: -10%; left: -5%; }
        @keyframes float { 0% { transform: translate(0, 0) scale(1); } 100% { transform: translate(60px, 40px) scale(1.05); } }
        .crystal-glass { background: rgba(255, 255, 255, 0.4); backdrop-filter: blur(25px); border: 1px solid rgba(255, 255, 255, 0.7); box-shadow: 0 8px 32px 0 rgba(188, 170, 164, 0.05); }
        .brilho-cristalino { position: absolute; top: -150%; left: -150%; width: 300%; height: 300%; background: linear-gradient(45deg, transparent 45%, rgba(255, 255, 255, 0.15) 50%, transparent 55%); transition: all 0.8s; pointer-events: none; }
        .crystal-glass:hover .brilho-cristalino { top: 150%; left: 150%; }
        .btn-luxury { background: #1a1a1a; color: #ffffff; border: 1px solid #1a1a1a; text-transform: uppercase; letter-spacing: 0.25em; font-size: 7px; padding: 1.2rem 3rem; transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1); font-weight: 600; display: inline-block; cursor: pointer; text-align: center; }
        .btn-luxury:hover { background: transparent; color: #1a1a1a; transform: translateY(-2px); box-shadow: 0 10px 30px rgba(188, 170, 164, 0.1); }
        .section-tag { color: #bcaaa4; letter-spacing: 0.5em; text-transform: uppercase; font-size: 0.65rem; font-weight: 600; display: block; }
        @keyframes shimmer { 0% { background-position: -200% center; } 100% { background-position: 200% center; } }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #d7ccc8; border-radius: 10px; }
      `}</style>
    </div>
  );
};

export default App;
