import { Calendar, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Blog() {
  const posts = [
    {
      title: "Retrofit em Sopradoras Sidel SBO: Vale a pena?",
      excerpt: "Análise comparativa de custos entre manutenção corretiva, retrofit e aquisição de máquina nova. Entenda o ROI da modernização.",
      date: "12 Fev 2024",
      author: "Eng. Carlos Silva",
      category: "Retrofit",
      readTime: "5 min"
    },
    {
      title: "Obsolescência Programada na Automação Industrial",
      excerpt: "Como gerenciar o ciclo de vida dos componentes eletrônicos da sua planta e evitar paradas não planejadas por falta de peças.",
      date: "28 Jan 2024",
      author: "Eng. Roberto Mendes",
      category: "Gestão",
      readTime: "4 min"
    },
    {
      title: "Manutenção Preventiva em Inversores de Frequência",
      excerpt: "Guia técnico sobre a troca de capacitores e limpeza de dissipadores para estender a vida útil dos seus drives Danfoss e Siemens.",
      date: "15 Jan 2024",
      author: "Téc. André Souza",
      category: "Manutenção",
      readTime: "6 min"
    },
    {
      title: "Migração de Simatic S5 para S7-1500",
      excerpt: "Desafios e benefícios da atualização da plataforma de controle Siemens. Estudos de caso na indústria de bebidas.",
      date: "03 Dez 2023",
      author: "Eng. Carlos Silva",
      category: "Automação",
      readTime: "8 min"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b border-slate-200 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-slate-900 mb-4">Blog Técnico</h1>
          <p className="text-slate-600 max-w-2xl">
            Artigos, estudos de caso e notícias sobre automação industrial e manutenção.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <article key={i} className="bg-white border border-slate-200 rounded overflow-hidden hover:shadow-md transition-shadow flex flex-col">
              <div className="h-48 bg-slate-200 relative">
                <div className="absolute top-4 left-4 bg-cyan-600 text-white text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">
                  {post.category}
                </div>
                {/* Placeholder for blog image */}
                <div className="w-full h-full flex items-center justify-center text-slate-400">
                  <span className="font-mono text-sm">Imagem do Artigo</span>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {post.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    {post.author}
                  </div>
                </div>
                <h2 className="text-xl font-bold text-slate-900 mb-3 hover:text-cyan-700 transition-colors cursor-pointer">
                  {post.title}
                </h2>
                <p className="text-slate-600 text-sm mb-6 flex-1">
                  {post.excerpt}
                </p>
                <Link to="#" className="inline-flex items-center text-cyan-700 font-semibold text-sm hover:gap-2 transition-all">
                  Ler artigo completo <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
