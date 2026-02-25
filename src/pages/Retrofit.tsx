import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export default function Retrofit() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-slate-900 text-white py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Retrofit Industrial</h1>
            <p className="text-xl text-slate-400 max-w-3xl">
              Modernização de sopradoras e linhas de envase. Substituição de sistemas obsoletos por tecnologias atuais (Siemens S7-1500, Rockwell ControlLogix).
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="md:col-span-2 space-y-12">
            <section>
              <h2 className="text-2xl font-bold mb-6 text-slate-900 border-l-4 border-cyan-600 pl-4">Por que fazer Retrofit?</h2>
              <p className="text-slate-700 leading-relaxed mb-6">
                Máquinas robustas como as sopradoras Krones e Sidel possuem mecânica para durar décadas, mas a eletrônica se torna obsoleta em poucos anos. O Retrofit é a solução economicamente viável para manter a produtividade sem o custo de uma máquina nova.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  "Eliminação de paradas por falhas eletrônicas",
                  "Disponibilidade de peças de reposição no mercado",
                  "Adequação às normas de segurança NR-12",
                  "Melhoria na interface de operação (IHM)",
                  "Integração com sistemas MES/ERP",
                  "Redução do consumo de energia"
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 bg-white p-4 rounded border border-slate-200">
                    <CheckCircle2 className="w-5 h-5 text-cyan-600 shrink-0 mt-0.5" />
                    <span className="text-sm font-medium text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-6 text-slate-900 border-l-4 border-cyan-600 pl-4">Nossa Metodologia</h2>
              <div className="space-y-8">
                {[
                  {
                    step: "01",
                    title: "Levantamento Técnico",
                    desc: "Análise detalhada do hardware existente, software e necessidades operacionais."
                  },
                  {
                    step: "02",
                    title: "Engenharia de Projeto",
                    desc: "Desenvolvimento dos esquemas elétricos (Eplan) e software de controle."
                  },
                  {
                    step: "03",
                    title: "Instalação e Comissionamento",
                    desc: "Execução com parada programada mínima. Testes em vazio e em carga."
                  },
                  {
                    step: "04",
                    title: "Treinamento e Acompanhamento",
                    desc: "Capacitação da equipe de operação e manutenção. Operação assistida."
                  }
                ].map((phase, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="text-3xl font-bold text-slate-200 font-mono">{phase.step}</div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 mb-2">{phase.title}</h3>
                      <p className="text-slate-600">{phase.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="bg-white p-6 rounded border border-slate-200 shadow-sm">
              <h3 className="font-bold text-slate-900 mb-4 uppercase text-sm tracking-wider">Máquinas Atendidas</h3>
              <ul className="space-y-3 text-sm text-slate-600">
                <li className="border-b border-slate-100 pb-2">Krones Contiform (Séries antigas)</li>
                <li className="border-b border-slate-100 pb-2">Sidel SBO (Series 1 e 2)</li>
                <li className="border-b border-slate-100 pb-2">KHS Corpoplast</li>
                <li className="border-b border-slate-100 pb-2">Enchedoras e Rotuladoras</li>
              </ul>
            </div>

            <div className="bg-cyan-900 text-white p-8 rounded shadow-lg">
              <h3 className="font-bold text-xl mb-4">Solicite um Estudo</h3>
              <p className="text-cyan-100 mb-6 text-sm">
                Envie os dados da sua máquina e receba uma pré-análise de viabilidade técnica.
              </p>
              <a 
                href="https://wa.me/5511999999999"
                className="block w-full text-center bg-white text-cyan-900 font-bold py-3 rounded hover:bg-cyan-50 transition-colors"
              >
                Falar com Engenheiro
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
