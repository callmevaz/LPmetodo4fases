/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  CheckCircle2, 
  ArrowRight, 
  Star, 
  ShieldCheck, 
  Users, 
  HeartPulse, 
  Zap, 
  Flame, 
  Activity, 
  Sparkles,
  ChevronRight,
  Mail,
  User
} from "lucide-react";
import { useState, useEffect, FormEvent } from "react";

// --- Components ---

const BackgroundAnimation = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none opacity-40">
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-1/4 -left-1/4 w-full h-full bg-primary/10 rounded-full blur-[120px]"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          x: [0, -40, 0],
          y: [0, -60, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-1/4 -right-1/4 w-full h-full bg-primary/5 rounded-full blur-[100px]"
      />
    </div>
  );
};

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-secondary/80 backdrop-blur-md border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl">4</div>
          <span className="font-display font-bold text-xl tracking-tight text-primary">MÉTODO 4 FASES</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#metodo" className="text-sm font-medium hover:text-primary transition-colors">O Método</a>
          <a href="#resultados" className="text-sm font-medium hover:text-primary transition-colors">Resultados</a>
          <a href="#comecar" className="px-5 py-2.5 bg-primary text-white rounded-full text-sm font-semibold hover:shadow-lg hover:shadow-primary/20 transition-all">Começar Agora</a>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-6">
            <Sparkles className="w-3 h-3" />
            Programa Premium de Emagrecimento
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] mb-6 text-gray-900">
            Transforme seu corpo em apenas <span className="text-primary">5 semanas.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-xl leading-relaxed">
            O Método 4 Fases une ciência avançada, acompanhamento profissional e uma abordagem humana para garantir resultados reais e duradouros.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#comecar" 
              className="px-8 py-4 bg-primary text-white rounded-full font-bold text-lg flex items-center justify-center gap-2 hover:shadow-xl hover:shadow-primary/30 transition-all group"
            >
              Quero Transformar Meu Corpo
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <div className="flex items-center gap-3 px-4 py-2">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-secondary bg-gray-200 overflow-hidden">
                    <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <div className="flex text-yellow-500">
                  {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                </div>
                <p className="text-gray-500 font-medium">+1.500 vidas transformadas</p>
              </div>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl shadow-black/10 border-8 border-white">
            <img 
              src="https://picsum.photos/seed/wellness/800/1000" 
              alt="Estilo de vida saudável" 
              className="w-full h-auto"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
          </div>
          
          {/* Floating Stats */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 -right-6 z-20 bg-white p-4 rounded-2xl shadow-xl border border-black/5"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-bold uppercase tracking-tighter">Resultados</p>
                <p className="text-lg font-bold text-gray-900">-10% Peso Corporal</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-6 -left-6 z-20 bg-white p-4 rounded-2xl shadow-xl border border-black/5"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 text-primary rounded-full flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-bold uppercase tracking-tighter">Garantia</p>
                <p className="text-lg font-bold text-gray-900">100% Científico</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const SocialProof = () => {
  const testimonials = [
    {
      name: "Mariana Silva",
      result: "Perdi 8kg em 5 semanas",
      text: "O acompanhamento foi o diferencial. Me senti acolhida e segura durante todo o processo. Recomendo para todos!",
      image: "https://picsum.photos/seed/mariana/100/100"
    },
    {
      name: "Ricardo Santos",
      result: "Menos 12kg e mais energia",
      text: "Nunca imaginei que um método pudesse ser tão eficaz e sem sofrimento. Minha saúde mudou completamente.",
      image: "https://picsum.photos/seed/ricardo/100/100"
    },
    {
      name: "Ana Paula Costa",
      result: "Transformação real",
      text: "As 4 fases são muito bem estruturadas. Você entende o que está acontecendo com seu corpo. Incrível!",
      image: "https://picsum.photos/seed/anapaula/100/100"
    }
  ];

  return (
    <section id="resultados" className="py-24 px-6 bg-white/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 mb-4">Histórias de Transformação</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Veja como o Método 4 Fases já mudou a vida de centenas de pessoas que buscavam saúde e autoestima.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-black/5 hover:shadow-xl hover:shadow-black/5 transition-all"
            >
              <div className="flex text-primary mb-4">
                {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-gray-700 italic mb-6 leading-relaxed">"{t.text}"</p>
              <div className="flex items-center gap-4">
                <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full" referrerPolicy="no-referrer" />
                <div>
                  <p className="font-bold text-gray-900">{t.name}</p>
                  <p className="text-sm text-primary font-semibold">{t.result}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block p-1 rounded-full bg-secondary border border-black/5">
            <div className="flex items-center gap-8 px-6 py-3">
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">Até 10%</p>
                <p className="text-xs text-gray-500 font-bold uppercase">Peso Corporal</p>
              </div>
              <div className="w-px h-10 bg-black/10" />
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">+1.5k</p>
                <p className="text-xs text-gray-500 font-bold uppercase">Alunos</p>
              </div>
              <div className="w-px h-10 bg-black/10" />
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">5 Sem.</p>
                <p className="text-xs text-gray-500 font-bold uppercase">Duração</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Method = () => {
  const phases = [
    {
      title: "Desintoxicação",
      desc: "Limpeza profunda do organismo e redução de inflamações.",
      icon: <Sparkles className="w-6 h-6" />,
      color: "bg-blue-50 text-blue-600"
    },
    {
      title: "Ativação",
      desc: "Despertando o metabolismo para queima calórica eficiente.",
      icon: <Zap className="w-6 h-6" />,
      color: "bg-primary/10 text-primary"
    },
    {
      title: "Queima Intensiva",
      desc: "Foco total na redução de gordura corporal localizada.",
      icon: <Flame className="w-6 h-6" />,
      color: "bg-orange-50 text-orange-600"
    },
    {
      title: "Estabilização",
      desc: "Manutenção dos resultados e novo estilo de vida.",
      icon: <Activity className="w-6 h-6" />,
      color: "bg-green-50 text-green-600"
    }
  ];

  const pillars = [
    {
      title: "Método Exclusivo",
      desc: "Baseado em evidências científicas e protocolos médicos seguros.",
      icon: <ShieldCheck className="w-8 h-8" />
    },
    {
      title: "Acompanhamento",
      desc: "Profissionais especialistas guiando cada passo da sua jornada.",
      icon: <Users className="w-8 h-8" />
    },
    {
      title: "Acolhimento Real",
      desc: "Suporte emocional e humano para você nunca se sentir sozinha.",
      icon: <HeartPulse className="w-8 h-8" />
    }
  ];

  return (
    <section id="metodo" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 mb-4">O Método 4 Fases</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Um sistema passo a passo desenhado para respeitar a biologia do seu corpo e garantir uma transformação sustentável.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {phases.map((p, i) => (
            <div key={i} className="relative group">
              {i < phases.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 -translate-y-1/2 z-10">
                  <ChevronRight className="w-6 h-6 text-gray-300" />
                </div>
              )}
              <div className="bg-white p-8 rounded-3xl border border-black/5 h-full group-hover:border-primary/20 transition-all">
                <div className={`w-12 h-12 ${p.color} rounded-2xl flex items-center justify-center mb-6`}>
                  {p.icon}
                </div>
                <p className="text-xs font-bold text-gray-400 mb-2">FASE 0{i + 1}</p>
                <h3 className="text-xl font-display font-bold text-gray-900 mb-3">{p.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {pillars.map((p, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center text-primary mb-6">
                {p.icon}
              </div>
              <h3 className="text-xl font-display font-bold text-gray-900 mb-3">{p.title}</h3>
              <p className="text-gray-600 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FinalConversion = () => {
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section id="comecar" className="py-24 px-6 bg-primary text-white relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl" />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
        <div>
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 leading-tight">
            Sua nova vida começa com uma decisão.
          </h2>
          <p className="text-xl text-white/80 mb-10 leading-relaxed">
            Não deixe para amanhã a saúde e o corpo que você pode começar a construir hoje. Vagas limitadas para garantir a qualidade do acompanhamento.
          </p>
          
          <ul className="space-y-4 mb-10">
            {[
              "Resultados visíveis em 5 semanas",
              "Garantia de satisfação ou seu dinheiro de volta",
              "Segurança médica e científica",
              "Acesso vitalício à comunidade exclusiva"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-white/40" />
                <span className="font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white p-8 md:p-10 rounded-[2rem] shadow-2xl text-gray-900">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h3 className="text-2xl font-display font-bold mb-2">Garanta sua vaga</h3>
                <p className="text-gray-500 mb-8">Preencha os dados abaixo e entraremos em contato.</p>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1">Nome Completo</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input 
                        type="text" 
                        required
                        placeholder="Seu nome"
                        className="w-full pl-12 pr-4 py-4 bg-secondary rounded-2xl border-none focus:ring-2 focus:ring-primary transition-all"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1">E-mail</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input 
                        type="email" 
                        required
                        placeholder="seu@email.com"
                        className="w-full pl-12 pr-4 py-4 bg-secondary rounded-2xl border-none focus:ring-2 focus:ring-primary transition-all"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                  </div>
                  <button 
                    type="submit"
                    className="w-full py-5 bg-primary text-white rounded-2xl font-bold text-lg hover:shadow-xl hover:shadow-primary/20 transition-all active:scale-[0.98]"
                  >
                    Quero Começar Agora
                  </button>
                  <p className="text-center text-xs text-gray-400 mt-4">
                    Ao se inscrever, você concorda com nossos termos e política de privacidade.
                  </p>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10"
              >
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-display font-bold mb-4">Inscrição Recebida!</h3>
                <p className="text-gray-600 mb-8">
                  Parabéns, {formData.name.split(' ')[0]}! Em breve nossa equipe entrará em contato com você via e-mail.
                </p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="text-primary font-bold hover:underline"
                >
                  Voltar
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 px-6 bg-secondary border-t border-black/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">4</div>
          <span className="font-display font-bold tracking-tight text-gray-900">MÉTODO 4 FASES</span>
        </div>
        <p className="text-sm text-gray-500">© 2026 Método 4 Fases. Todos os direitos reservados.</p>
        <div className="flex gap-6">
          <a href="#" className="text-gray-400 hover:text-primary transition-colors"><ShieldCheck className="w-5 h-5" /></a>
          <a href="#" className="text-gray-400 hover:text-primary transition-colors"><Users className="w-5 h-5" /></a>
          <a href="#" className="text-gray-400 hover:text-primary transition-colors"><HeartPulse className="w-5 h-5" /></a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-primary/20 selection:text-primary">
      <BackgroundAnimation />
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <Method />
        <FinalConversion />
      </main>
      <Footer />
    </div>
  );
}
