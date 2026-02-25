import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar, Footer } from '@/components/Layout';
import Home from '@/pages/Home';
import Retrofit from '@/pages/Retrofit';
import Products from '@/pages/Products';
import Contact from '@/pages/Contact';
import About from '@/pages/About';
import Blog from '@/pages/Blog';
import Services from '@/pages/Services';

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen font-sans text-slate-900">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/retrofit" element={<Retrofit />} />
            <Route path="/produtos" element={<Products />} />
            <Route path="/contato" element={<Contact />} />
            <Route path="/sobre" element={<About />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/servicos" element={<Services />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
