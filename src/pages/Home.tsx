import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Settings, Cpu, Wrench, Activity, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* HERO SECTION - Industrial Premium */}
      <section className="relative bg-slate-900 text-white min-h-[600px] flex items-center overflow-hidden">
        {/* Abstract Technical Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
          <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-cyan-500 opacity-20 blur-[100px]"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-cyan-400 text-xs font-medium uppercase tracking-wider mb-6">
              <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></span>
              Desde 2005
            </div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 tracking-tight text-white">
              Engenharia de <span className="text-cyan-500">Alta Performance</span> para Indústria de Bebidas
            </h1>
            <p className="text-lg text-slate-400 mb-8 max-w-xl leading-relaxed">
              Especialistas em retrofit de sopradoras, automação industrial e manutenção de sistemas KHS, Krones e Sidel. Reduza o downtime e modernize sua linha de produção.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="https://wa.me/5511999999999"
                className="inline-flex items-center justify-center gap-2 bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-4 rounded-sm font-semibold transition-all"
              >
                Solicitar Diagnóstico Técnico
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link 
                to="/produtos"
                className="inline-flex items-center justify-center gap-2 bg-transparent border border-slate-600 hover:bg-slate-800 text-white px-8 py-4 rounded-sm font-semibold transition-all"
              >
                Catálogo de Peças
              </Link>
            </div>
          </motion.div>

          {/* Hero Visual - Technical Diagram/Image Placeholder */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden md:block"
          >
            <div className="relative rounded-lg overflow-hidden border border-slate-700 bg-slate-800/50 backdrop-blur shadow-2xl">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-blue-600"></div>
              <div className="p-6 grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="h-2 w-20 bg-slate-700 rounded"></div>
                  <div className="h-24 bg-slate-700/50 rounded border border-slate-600/50 flex items-center justify-center">
                    <Cpu className="text-slate-500 w-10 h-10" />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-2 w-24 bg-slate-700 rounded"></div>
                  <div className="h-24 bg-slate-700/50 rounded border border-slate-600/50 flex items-center justify-center">
                    <Settings className="text-slate-500 w-10 h-10" />
                  </div>
                </div>
                <div className="col-span-2 space-y-2">
                  <div className="h-2 w-32 bg-slate-700 rounded"></div>
                  <div className="h-32 bg-slate-700/50 rounded border border-slate-600/50 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
                    <Activity className="text-cyan-500 w-16 h-16" />
                    <div className="absolute bottom-4 left-4 font-mono text-xs text-cyan-400">
                      STATUS: OPERACIONAL<br/>
                      EFFICIENCY: 98.4%
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TRUST BAR */}
      <div className="bg-slate-100 border-b border-slate-200 py-8">
        <div className="container mx-auto px-4">
          <p className="text-center text-slate-500 text-sm font-medium uppercase tracking-widest mb-6">
            Expertise Técnica nas Plataformas
          </p>
          <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Text logos for simplicity, representing the brands */}
            <span className="text-2xl font-bold font-mono text-slate-800">KHS</span>
            <span className="text-2xl font-bold font-mono text-slate-800">KRONES</span>
            <span className="text-2xl font-bold font-mono text-slate-800">SIDEL</span>
            <span className="text-2xl font-bold font-mono text-slate-800">SIEMENS</span>
            <span className="text-2xl font-bold font-mono text-slate-800">ROCKWELL</span>
          </div>
        </div>
      </div>

      {/* PROBLEM / SOLUTION */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-slate-900">
                Sua linha de produção não pode parar por falta de peças ou obsolescência.
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center shrink-0">
                    <Activity className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">O Problema</h3>
                    <p className="text-slate-600">
                      Máquinas paradas, componentes descontinuados pelos fabricantes originais e altos custos de importação urgente.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-cyan-50 rounded-full flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-cyan-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">A Solução JLtech</h3>
                    <p className="text-slate-600">
                      Estoque estratégico de peças "hard-to-find", retrofit com tecnologia atual (Siemens/Rockwell) e atendimento técnico que entende sua urgência.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-slate-50 p-8 rounded-lg border border-slate-200">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-6">Nossos Diferenciais</h3>
              <ul className="space-y-4">
                {[
                  "Atendimento remoto e presencial imediato",
                  "Especialização em sopradoras PET",
                  "Laboratório próprio de eletrônica",
                  "Peças originais e equivalentes de alta performance",
                  "Garantia técnica em todos os serviços"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                    <div className="w-1.5 h-1.5 bg-cyan-600 rounded-full"></div>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 pt-8 border-t border-slate-200">
                <a href="/sobre" className="text-cyan-700 font-semibold hover:underline flex items-center gap-2">
                  Conheça nossa história <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-4">Soluções Industriais Integradas</h2>
            <p className="text-slate-600">
              Do fornecimento de componentes críticos à modernização completa de máquinas.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Retrofit de Sopradoras",
                desc: "Atualização tecnológica de CLPs, IHMs e Drivers para máquinas Krones e Sidel antigas. Aumente a vida útil do seu ativo.",
                icon: <Settings className="w-8 h-8 text-cyan-600" />,
                link: "/retrofit"
              },
              {
                title: "Peças Fora de Linha",
                desc: "Vasta gama de componentes descontinuados e difíceis de encontrar. CLPs, Inversores e Sensores prontos para entrega.",
                icon: <Cpu className="w-8 h-8 text-cyan-600" />,
                link: "/produtos"
              },
              {
                title: "Manutenção Técnica",
                desc: "Reparo em placas eletrônicas, servodrives e painéis de comando. Diagnóstico preciso com equipamentos de ponta.",
                icon: <Wrench className="w-8 h-8 text-cyan-600" />,
                link: "/servicos"
              }
            ].map((service, i) => (
              <div key={i} className="bg-white p-8 rounded border border-slate-200 hover:border-cyan-500 transition-colors group">
                <div className="mb-6 p-3 bg-slate-50 w-fit rounded group-hover:bg-cyan-50 transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900">{service.title}</h3>
                <p className="text-slate-600 mb-6 leading-relaxed text-sm">
                  {service.desc}
                </p>
                <Link to={service.link} className="text-cyan-700 font-semibold text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
                  Saiba mais <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 h-full w-1/3 bg-slate-800/50 skew-x-12 translate-x-20"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Precisa de suporte técnico urgente?</h2>
          <p className="text-slate-400 mb-10 max-w-2xl mx-auto text-lg">
            Nossa equipe de engenharia está pronta para diagnosticar e resolver paradas de máquina. Atendimento prioritário via WhatsApp.
          </p>
          <a 
            href="https://wa.me/5511999999999"
            className="inline-flex items-center gap-3 bg-cyan-600 hover:bg-cyan-500 text-white px-8 py-4 rounded-sm font-bold text-lg transition-all shadow-lg shadow-cyan-900/20"
          >
            <Phone className="w-5 h-5" />
            Falar com Especialista Agora
          </a>
        </div>
      </section>
    </div>
  );
}
