import { Link } from 'react-router-dom';
import { Instagram, Facebook, MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-secondary/30 border-t pt-16 pb-8">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <Link to="/" className="text-3xl font-bold tracking-tighter">
            <span className="text-primary italic">Fine</span>
            <span className="text-foreground">Art</span>
          </Link>
          <p className="text-muted-foreground text-sm">
            Transformando histórias em arte na pele desde 2015. Especialistas em realismo, fine line e piercings de alta joalheria.
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-2 bg-secondary rounded-full hover:bg-primary transition-colors">
              <Instagram size={20} />
            </a>
            <a href="#" className="p-2 bg-secondary rounded-full hover:bg-primary transition-colors">
              <Facebook size={20} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6">Links Rápidos</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li><Link to="/portfolio" className="hover:text-primary">Portfólio</Link></li>
            <li><Link to="/artistas" className="hover:text-primary">Artistas</Link></li>
            <li><Link to="/piercing" className="hover:text-primary">Piercing & Joias</Link></li>
            <li><Link to="/cuidados" className="hover:text-primary">Guia de Cuidados</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6">Contato</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-3">
              <Phone size={16} className="text-primary" />
              (11) 94145-7601
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} className="text-primary" />
              contato@fineartdiadema.com.br
            </li>
            <li className="flex items-center gap-3">
              <MapPin size={16} className="text-primary" />
              Av. Alda, 123 - Centro, Diadema - SP
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6">Horário</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-3">
              <Clock size={16} className="text-primary" />
              Seg - Sex: 10h às 20h
            </li>
            <li className="flex items-center gap-3">
              <Clock size={16} className="text-primary" />
              Sábado: 09h às 18h
            </li>
            <li className="text-primary font-medium mt-2">
              Atendimento com hora marcada
            </li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-16 pt-8 border-t text-center text-xs text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Fine Art Estúdio de Tatuagem & Piercing. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
