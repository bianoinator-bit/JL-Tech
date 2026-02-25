import { Settings, Cpu, Wrench, Activity, Zap, Monitor } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Services() {
  const services = [
    {
      title: "Retrofit de Sopradoras",
      desc: "Modernização completa do sistema de controle de sopradoras Krones e Sidel. Substituição de CLPs obsoletos (S5, S7-300) por S7-1500 ou ControlLogix.",
      icon: <Settings className="w-10 h-10 text-cyan-600" />,
      features: ["Novo painel elétrico", "Software atualizado", "Adequação NR-12", "IHM Touchscreen"]
    },
    {
      title: "Manutenção Eletrônica",
      desc: "Laboratório especializado em reparo de placas, inversores de frequência, servodrives e IHMs. Testes em bancada com carga simulada.",
      icon: <Cpu className="w-10 h-10 text-cyan-600" />,
      features: ["Orçamento em 24h", "Garantia de 6 meses", "Componentes originais", "Relatório técnico"]
    },
    {
      title: "Assistência Técnica de Campo",
      desc: "Equipe de engenheiros e técnicos disponíveis para atendimento in-loco. Diagnóstico de falhas, parametrização e start-up de máquinas.",
      icon: <Wrench className="w-10 h-10 text-cyan-600" />,
      features: ["Plantão 24/7", "Atendimento nacional", "Ferramental próprio", "Análise de rede"]
    },
    {
      title: "Programação de CLP e IHM",
      desc: "Desenvolvimento e alteração de softwares para automação industrial. Integração de sistemas e coleta de dados (Indústria 4.0).",
      icon: <Monitor className="w-10 h-10 text-cyan-600" />,
      features: ["Siemens TIA Portal", "Rockwell Studio 5000", "Backup de software", "Otimização de ciclo"]
    },
    {
      title: "Adequação NR-12",
      desc: "Projetos de segurança para máquinas e equipamentos. Instalação de barreiras, relés de segurança e validação técnica.",
      icon: <Activity className="w-10 h-10 text-cyan-600" />,
      features: ["Laudo técnico", "ART de engenharia", "Sensores de segurança", "Parada segura"]
    },
    {
      title: "Eficiência Energética",
      desc: "Estudo e implementação de soluções para redução de consumo de energia. Instalação de inversores e motores de alto rendimento.",
      icon: <Zap className="w-10 h-10 text-cyan-600" />,
      features: ["Análise de consumo", "Retorno de investimento", "Correção de fator de potência", "Drives regenerativos"]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-slate-900 text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-6">Serviços Especializados</h1>
          <p className="text-xl text-slate-400 max-w-3xl">
            Soluções técnicas de ponta a ponta para maximizar a disponibilidade e eficiência da sua planta industrial.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, i) => (
            <div key={i} className="bg-white p-8 rounded border border-slate-200 hover:border-cyan-500 transition-all hover:shadow-lg group">
              <div className="flex items-start gap-6">
                <div className="shrink-0 p-4 bg-slate-50 rounded group-hover:bg-cyan-50 transition-colors">
                  {service.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">{service.title}</h3>
                  <p className="text-slate-600 mb-6 leading-relaxed">
                    {service.desc}
                  </p>
                  <ul className="grid grid-cols-2 gap-2 mb-6">
                    {service.features.map((feature, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-slate-500 font-medium">
                        <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link 
                    to="/contato" 
                    className="inline-block bg-slate-900 text-white px-6 py-2 rounded text-sm font-semibold hover:bg-cyan-600 transition-colors"
                  >
                    Solicitar Orçamento
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
