import { motion } from 'motion/react';
import { Award, Users, History, Target } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-600 rounded-full blur-[100px] opacity-20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Nossa História</h1>
            <p className="text-xl text-slate-400 max-w-3xl">
              Desde 2005, a JLtech tem sido parceira estratégica da indústria de bebidas, fornecendo soluções de automação que garantem a continuidade da produção.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
          <div className="space-y-6 text-slate-700 leading-relaxed">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Excelência em Automação Industrial</h2>
            <p>
              Fundada com o objetivo de suprir a carência de suporte técnico especializado em máquinas de sopro (KHS, Krones e Sidel), a JLtech rapidamente se consolidou como referência em manutenção eletrônica e retrofit.
            </p>
            <p>
              Entendemos que cada minuto de máquina parada representa um prejuízo significativo. Por isso, desenvolvemos uma metodologia de trabalho focada na agilidade e na precisão técnica. Nosso laboratório em São Paulo está equipado com simuladores e bancadas de teste para garantir que cada reparo seja validado antes de retornar ao cliente.
            </p>
            <p>
              Hoje, além da manutenção, somos distribuidores de grandes marcas e possuímos um dos maiores estoques de peças descontinuadas do Brasil, atendendo grandes grupos do setor de bebidas e alimentos.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-6 rounded border border-slate-200 shadow-sm">
              <History className="w-10 h-10 text-cyan-600 mb-4" />
              <h3 className="text-4xl font-bold text-slate-900 mb-1">18+</h3>
              <p className="text-sm text-slate-500 font-medium uppercase">Anos de Experiência</p>
            </div>
            <div className="bg-white p-6 rounded border border-slate-200 shadow-sm">
              <Users className="w-10 h-10 text-cyan-600 mb-4" />
              <h3 className="text-4xl font-bold text-slate-900 mb-1">500+</h3>
              <p className="text-sm text-slate-500 font-medium uppercase">Clientes Atendidos</p>
            </div>
            <div className="bg-white p-6 rounded border border-slate-200 shadow-sm">
              <Target className="w-10 h-10 text-cyan-600 mb-4" />
              <h3 className="text-4xl font-bold text-slate-900 mb-1">98%</h3>
              <p className="text-sm text-slate-500 font-medium uppercase">Taxa de Sucesso</p>
            </div>
            <div className="bg-white p-6 rounded border border-slate-200 shadow-sm">
              <Award className="w-10 h-10 text-cyan-600 mb-4" />
              <h3 className="text-4xl font-bold text-slate-900 mb-1">24h</h3>
              <p className="text-sm text-slate-500 font-medium uppercase">Suporte Técnico</p>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="bg-white rounded-lg border border-slate-200 p-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">Pilares Corporativos</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-slate-700" />
              </div>
              <h3 className="font-bold text-lg mb-2">Precisão Técnica</h3>
              <p className="text-slate-600 text-sm">Não trabalhamos com "tentativa e erro". Nossos diagnósticos são baseados em engenharia e dados.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-slate-700" />
              </div>
              <h3 className="font-bold text-lg mb-2">Parceria de Longo Prazo</h3>
              <p className="text-slate-600 text-sm">Buscamos construir relacionamentos duradouros baseados em confiança e transparência.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-slate-700" />
              </div>
              <h3 className="font-bold text-lg mb-2">Qualidade Garantida</h3>
              <p className="text-slate-600 text-sm">Todos os serviços e peças possuem garantia estendida e suporte pós-venda.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
