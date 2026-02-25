import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'A Empresa', path: '/sobre' },
    { name: 'Retrofit', path: '/retrofit' },
    { name: 'Serviços', path: '/servicos' },
    { name: 'Produtos', path: '/produtos' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contato', path: '/contato' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      {/* Top Bar - Industrial Trust Signals */}
      <div className="bg-slate-900 text-slate-300 text-xs py-2 hidden md:block">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex gap-6">
            <span>Fundada em 2005</span>
            <span>Especialistas em KHS, Krones, Sidel</span>
          </div>
          <div className="flex gap-6 font-mono">
            <span>Suporte: (11) 99999-9999</span>
            <span>comercial@jltech.com.br</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-slate-900 text-white flex items-center justify-center font-bold text-xl rounded-sm group-hover:bg-cyan-700 transition-colors">
            JL
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-slate-900 leading-none text-lg tracking-tight">JLtech</span>
            <span className="text-[10px] uppercase tracking-widest text-slate-500 font-medium">Automação</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "text-sm font-medium transition-colors hover:text-cyan-700 uppercase tracking-wide",
                location.pathname === link.path ? "text-cyan-700 font-semibold" : "text-slate-600"
              )}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex items-center">
          <a
            href="https://wa.me/5511999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 text-sm font-medium hover:bg-slate-800 transition-colors rounded-sm"
          >
            <Phone className="w-4 h-4" />
            <span>Falar com Engenheiro</span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 text-slate-600"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-t border-slate-200 bg-white overflow-hidden"
          >
            <nav className="flex flex-col p-4 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between text-slate-700 font-medium py-2 border-b border-slate-100 last:border-0"
                >
                  {link.name}
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </Link>
              ))}
              <a
                href="https://wa.me/5511999999999"
                className="mt-4 flex items-center justify-center gap-2 bg-slate-900 text-white px-4 py-3 text-sm font-medium rounded-sm"
              >
                <Phone className="w-4 h-4" />
                Atendimento Imediato
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t-4 border-cyan-600">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white text-slate-900 flex items-center justify-center font-bold rounded-sm">
                JL
              </div>
              <span className="font-bold text-white text-lg">JLtech</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Soluções avançadas em automação industrial e manutenção eletroeletrônica. 
              Especialistas em retrofit de sopradoras e linhas de envase desde 2005.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Navegação</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/sobre" className="hover:text-cyan-400 transition-colors">Sobre a JLtech</Link></li>
              <li><Link to="/retrofit" className="hover:text-cyan-400 transition-colors">Retrofit Industrial</Link></li>
              <li><Link to="/produtos" className="hover:text-cyan-400 transition-colors">Peças Fora de Linha</Link></li>
              <li><Link to="/servicos" className="hover:text-cyan-400 transition-colors">Manutenção Técnica</Link></li>
            </ul>
          </div>

          {/* Specializations */}
          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Especialidades</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2"><div className="w-1 h-1 bg-cyan-500 rounded-full"></div>Automação KHS</li>
              <li className="flex items-center gap-2"><div className="w-1 h-1 bg-cyan-500 rounded-full"></div>Sistemas Krones</li>
              <li className="flex items-center gap-2"><div className="w-1 h-1 bg-cyan-500 rounded-full"></div>Manutenção Sidel</li>
              <li className="flex items-center gap-2"><div className="w-1 h-1 bg-cyan-500 rounded-full"></div>Linha SVLEC</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Contato</h3>
            <ul className="space-y-4 text-sm font-mono">
              <li className="flex items-start gap-3">
                <span className="text-cyan-500">📍</span>
                <span>Rua Industrial, 123<br/>São Paulo - SP</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-cyan-500">📞</span>
                <span>(11) 99999-9999</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-cyan-500">✉️</span>
                <span>comercial@jltech.com.br</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} JLtech Materiais Elétricos Ltda. Todos os direitos reservados.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link to="/privacidade" className="hover:text-white">Privacidade</Link>
            <Link to="/termos" className="hover:text-white">Termos de Uso</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
