import { Mail, MapPin, Phone, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b border-slate-200 py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-slate-900 mb-4">Fale com a Engenharia</h1>
          <p className="text-slate-600 max-w-2xl">
            Canais diretos para suporte técnico, comercial e administrativo.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded border border-slate-200">
                <div className="w-10 h-10 bg-cyan-50 rounded flex items-center justify-center mb-4">
                  <Phone className="w-5 h-5 text-cyan-700" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">Telefone / WhatsApp</h3>
                <p className="text-slate-600 text-sm mb-1">Comercial: (11) 99999-9999</p>
                <p className="text-slate-600 text-sm">Plantão 24h: (11) 98888-8888</p>
              </div>
              
              <div className="bg-white p-6 rounded border border-slate-200">
                <div className="w-10 h-10 bg-cyan-50 rounded flex items-center justify-center mb-4">
                  <Mail className="w-5 h-5 text-cyan-700" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">E-mail</h3>
                <p className="text-slate-600 text-sm mb-1">vendas@jltech.com.br</p>
                <p className="text-slate-600 text-sm">engenharia@jltech.com.br</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded border border-slate-200">
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-cyan-50 rounded flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-cyan-700" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">Sede Operacional</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Rua Industrial, 123 - Distrito Industrial<br/>
                    São Paulo - SP, 01234-567<br/>
                    Brasil
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 text-white p-8 rounded">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-cyan-500" />
                Horário de Atendimento
              </h3>
              <div className="space-y-2 text-sm text-slate-300">
                <div className="flex justify-between border-b border-slate-700 pb-2">
                  <span>Segunda a Sexta</span>
                  <span>08:00 - 18:00</span>
                </div>
                <div className="flex justify-between border-b border-slate-700 pb-2">
                  <span>Sábado</span>
                  <span>08:00 - 12:00</span>
                </div>
                <div className="flex justify-between pt-2 text-cyan-400 font-medium">
                  <span>Plantão Técnico</span>
                  <span>24 Horas</span>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 rounded border border-slate-200 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Envie sua Mensagem</h2>
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Nome Completo</label>
                  <input type="text" className="w-full p-3 border border-slate-300 rounded focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Empresa</label>
                  <input type="text" className="w-full p-3 border border-slate-300 rounded focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all" />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">E-mail Corporativo</label>
                  <input type="email" className="w-full p-3 border border-slate-300 rounded focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Telefone</label>
                  <input type="tel" className="w-full p-3 border border-slate-300 rounded focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Assunto</label>
                <select className="w-full p-3 border border-slate-300 rounded focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all bg-white">
                  <option>Cotação de Peças</option>
                  <option>Agendar Visita Técnica</option>
                  <option>Projeto de Retrofit</option>
                  <option>Outros</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Mensagem</label>
                <textarea rows={4} className="w-full p-3 border border-slate-300 rounded focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all"></textarea>
              </div>

              <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-4 rounded transition-colors">
                Enviar Solicitação
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
