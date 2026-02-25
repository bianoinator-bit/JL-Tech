import { Search, Filter } from 'lucide-react';

export default function Products() {
  const products = [
    {
      name: "Módulo Siemens S7-300 CPU 315-2DP",
      category: "CLP",
      status: "Disponível",
      condition: "Remanufaturado",
      sku: "6ES7315-2AG10-0AB0"
    },
    {
      name: "Inversor Danfoss VLT 5000",
      category: "Drives",
      status: "Sob Consulta",
      condition: "Usado Testado",
      sku: "175Z3055"
    },
    {
      name: "IHM Allen Bradley PanelView 1000",
      category: "IHM",
      status: "Disponível",
      condition: "Novo (Surplus)",
      sku: "2711-T10C20"
    },
    {
      name: "Servo Motor Indramat MKD",
      category: "Motores",
      status: "Disponível",
      condition: "Remanufaturado",
      sku: "MKD090B-047-GP0-KN"
    },
    {
      name: "Fonte Siemens SITOP 24V 20A",
      category: "Fontes",
      status: "Disponível",
      condition: "Novo",
      sku: "6EP1336-3BA00"
    },
    {
      name: "Cartão Sidel PCC",
      category: "Especiais",
      status: "Sob Consulta",
      condition: "Reparado",
      sku: "SDL-PCC-001"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b border-slate-200 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-slate-900 mb-4">Catálogo de Peças</h1>
          <p className="text-slate-600 max-w-2xl">
            Especialistas em componentes descontinuados e "hard-to-find". 
            Todas as peças passam por rigoroso teste em bancada e possuem garantia de 6 meses.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Search Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Busque por part number, modelo ou fabricante..." 
              className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-cyan-500 font-mono text-sm"
            />
          </div>
          <button className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-300 rounded text-slate-700 font-medium hover:bg-slate-50">
            <Filter className="w-4 h-4" />
            Filtros
          </button>
        </div>

        {/* Product Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, i) => (
            <div key={i} className="bg-white border border-slate-200 rounded p-6 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-700 bg-cyan-50 px-2 py-1 rounded">
                  {product.category}
                </span>
                <span className={`text-xs font-medium px-2 py-1 rounded ${
                  product.status === 'Disponível' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'
                }`}>
                  {product.status}
                </span>
              </div>
              <h3 className="font-bold text-slate-900 mb-2">{product.name}</h3>
              <div className="space-y-2 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Condição:</span>
                  <span className="font-medium text-slate-700">{product.condition}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">SKU:</span>
                  <span className="font-mono text-slate-700">{product.sku}</span>
                </div>
              </div>
              <button className="w-full py-2 border border-slate-900 text-slate-900 font-semibold rounded hover:bg-slate-900 hover:text-white transition-colors text-sm">
                Solicitar Cotação
              </button>
            </div>
          ))}
        </div>

        {/* SVLEC Banner */}
        <div className="mt-16 bg-slate-900 rounded-lg p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-2xl font-bold mb-2">Distribuidor Autorizado SVLEC</h2>
            <p className="text-slate-400 max-w-xl">
              Conectores, cabos, módulos de I/O remota e soluções de conectividade industrial com qualidade alemã e custo competitivo.
            </p>
          </div>
          <button className="px-8 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded whitespace-nowrap">
            Ver Catálogo SVLEC
          </button>
        </div>
      </div>
    </div>
  );
}
