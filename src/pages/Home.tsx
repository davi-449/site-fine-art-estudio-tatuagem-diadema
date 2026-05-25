import { Star, ShieldCheck, Zap, Heart, MapPin, ChevronRight, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1590201772218-35616f86e300?q=80&w=2070&auto=format&fit=crop"
            alt="Fine Art Tattoo Studio"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center space-y-8">
          <div className="inline-block px-4 py-1.5 bg-primary/20 border border-primary/30 rounded-full text-primary text-xs font-bold tracking-widest uppercase mb-4 animate-pulse">
            O Melhor de Diadema
          </div>
          <h1 className="text-5xl md:text-8xl font-bold tracking-tighter leading-none">
            Sua Pele, Nossa <span className="text-primary italic">Obra-Prima</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground font-light">
            Especialistas em transformar ideias em arte eterna. Realismo, Fine Line e Piercing de Alta Joalheria em um ambiente sofisticado e seguro.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a
              href="https://wa.me/5511941457601"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-primary text-primary-foreground px-10 py-4 rounded-full text-lg font-bold hover:scale-105 transition-transform flex items-center justify-center gap-2"
            >
              <MessageSquare size={20} />
              AGENDAR MINHA SESSÃO
            </a>
            <Link
              to="/portfolio"
              className="w-full sm:w-auto bg-white/10 backdrop-blur-sm border border-white/20 text-white px-10 py-4 rounded-full text-lg font-bold hover:bg-white/20 transition-all flex items-center justify-center gap-2"
            >
              VER PORTFÓLIO
              <ChevronRight size={20} />
            </Link>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
          <div className="w-1 h-12 rounded-full bg-gradient-to-b from-primary to-transparent"></div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="bg-secondary/50 py-12 border-y border-white/5">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-around gap-8 text-center md:text-left">
          <div className="flex items-center gap-4">
            <div className="flex text-primary">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={24} fill="currentColor" />
              ))}
            </div>
            <div>
              <p className="text-2xl font-bold">4.9 / 5.0</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">952 Avaliações no Google</p>
            </div>
          </div>
          <div className="h-10 w-px bg-white/10 hidden md:block"></div>
          <div className="flex items-center gap-3">
            <ShieldCheck size={32} className="text-primary" />
            <p className="text-sm font-medium uppercase tracking-widest">100% Esterilizado & Seguro</p>
          </div>
          <div className="h-10 w-px bg-white/10 hidden md:block"></div>
          <div className="flex items-center gap-3">
            <Zap size={32} className="text-primary" />
            <p className="text-sm font-medium uppercase tracking-widest">Materiais Premium</p>
          </div>
        </div>
      </section>

      {/* Sobre o Estúdio */}
      <section className="py-24 container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-primary"></div>
          <img
            src="https://images.unsplash.com/photo-1504198458649-012800d46321?q=80&w=1000&auto=format&fit=crop"
            alt="Interior do Estúdio"
            className="rounded-2xl grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl"
          />
          <div className="absolute -bottom-8 -right-8 bg-primary p-8 rounded-xl hidden lg:block">
            <p className="text-4xl font-bold">+10 ANOS</p>
            <p className="text-xs uppercase tracking-tighter">De Experiência Artística</p>
          </div>
        </div>
        <div className="space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold">Muito além de um estúdio, <br /><span className="text-primary italic">um conceito.</span></h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            O Fine Art Estúdio nasceu com o propósito de elevar a tatuagem ao patamar das belas artes. Localizado no coração de Diadema, oferecemos um ambiente exclusivo, climatizado e focado na experiência do cliente.
          </p>
          <ul className="space-y-4 pt-4">
            <li className="flex items-start gap-3">
              <div className="mt-1 bg-primary/10 p-1 rounded">
                <Heart size={18} className="text-primary" />
              </div>
              <span>Atendimento personalizado do briefing à cicatrização.</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="mt-1 bg-primary/10 p-1 rounded">
                <Heart size={18} className="text-primary" />
              </div>
              <span>Biossegurança rigorosa seguindo todas as normas da ANVISA.</span>
            </li>
          </ul>
          <Link to="/portfolio" className="inline-block text-primary font-bold border-b-2 border-primary pb-1 hover:text-white hover:border-white transition-all">
            CONHEÇA NOSSA HISTÓRIA
          </Link>
        </div>
      </section>

      {/* Serviços */}
      <section className="bg-secondary/20 py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">Nossas Especialidades</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Excelência técnica e artística em cada detalhe.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="group relative overflow-hidden rounded-3xl aspect-[16/10]">
              <img
                src="https://images.unsplash.com/photo-1560707303-4e980ce876ad?q=80&w=1000&auto=format&fit=crop"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                alt="Tatuagem Artística"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-80"></div>
              <div className="absolute bottom-0 p-8 space-y-2">
                <h3 className="text-3xl font-bold">Tatuagem Autoral</h3>
                <p className="text-muted-foreground">Realismo, Blackwork, Fine Line e Colorido.</p>
                <Link to="/portfolio" className="flex items-center gap-2 text-primary font-bold pt-4 group-hover:translate-x-2 transition-transform">
                  VER TRABALHOS <ChevronRight size={20} />
                </Link>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-3xl aspect-[16/10]">
              <img
                src="https://images.unsplash.com/photo-1512413316925-fd4b93f31521?q=80&w=1000&auto=format&fit=crop"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                alt="Piercing"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-80"></div>
              <div className="absolute bottom-0 p-8 space-y-2">
                <h3 className="text-3xl font-bold">Body Piercing</h3>
                <p className="text-muted-foreground">Joalheria em Titânio e Ouro 18k.</p>
                <Link to="/piercing" className="flex items-center gap-2 text-primary font-bold pt-4 group-hover:translate-x-2 transition-transform">
                  VER JOIAS <ChevronRight size={20} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Galeria de Destaques */}
      <section className="py-24 container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold">Portfólio em Destaque</h2>
            <p className="text-muted-foreground mt-4">Uma pequena amostra do que criamos diariamente.</p>
          </div>
          <Link to="/portfolio" className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-primary hover:text-white transition-colors">
            VER TUDO
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            "https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?q=80&w=600",
            "https://images.unsplash.com/photo-1550537687-c91072c4792d?q=80&w=600",
            "https://images.unsplash.com/photo-1542332606-b3d8c61783b1?q=80&w=600",
            "https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=600",
          ].map((url, i) => (
            <div key={i} className="aspect-square overflow-hidden rounded-xl grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer">
              <img src={url} alt={`Portfolio item ${i}`} className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
            </div>
          ))}
        </div>
      </section>

      {/* Artistas */}
      <section className="bg-secondary/30 py-24">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">Mestres da Arte</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { name: "Thiago Art", style: "Realismo Preto e Cinza", img: "https://images.unsplash.com/photo-1568515045052-f9a854d70bfd?q=80&w=500" },
              { name: "Lana Moon", style: "Fine Line & Botânico", img: "https://images.unsplash.com/photo-1590201772218-35616f86e300?q=80&w=500" },
              { name: "Marco Ink", style: "Traditional & Blackwork", img: "https://images.unsplash.com/photo-1533219057257-4bb9ed5d2cc6?q=80&w=500" },
            ].map((artist, i) => (
              <div key={i} className="group text-center space-y-4">
                <div className="aspect-[4/5] overflow-hidden rounded-2xl relative">
                  <img src={artist.img} alt={artist.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <h3 className="text-2xl font-bold">{artist.name}</h3>
                <p className="text-primary font-medium">{artist.style}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Localização */}
      <section className="py-24 container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold">Onde a mágica acontece</h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <MapPin className="text-primary flex-shrink-0" size={28} />
                <div>
                  <p className="text-xl font-bold">Endereço</p>
                  <p className="text-muted-foreground">Av. Alda, 123 - Centro, Diadema - SP, 09910-170</p>
                </div>
              </div>
              <div className="bg-secondary/50 p-6 rounded-2xl space-y-2">
                <p className="font-bold">Como chegar:</p>
                <p className="text-sm text-muted-foreground">Estamos localizados a 5 minutos do Terminal Diadema, com fácil acesso por transporte público e estacionamento conveniado ao lado.</p>
              </div>
              <a 
                href="https://goo.gl/maps/placeholder" 
                target="_blank" 
                className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform"
              >
                ABRIR NO GOOGLE MAPS
              </a>
            </div>
          </div>
          <div className="h-[450px] bg-secondary rounded-3xl overflow-hidden border border-white/5 relative">
            {/* Placeholder for Map - In a real app we'd use Google Maps Embed or Leaflet */}
            <img 
              src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=1000&auto=format&fit=crop" 
              className="w-full h-full object-cover opacity-60 grayscale"
              alt="Localização"
            />
            <div className="absolute inset-0 flex items-center justify-center">
               <div className="bg-background/80 backdrop-blur-md p-6 rounded-2xl border border-primary/20 text-center">
                  <MapPin size={48} className="text-primary mx-auto mb-2" />
                  <p className="font-bold">Fine Art Estúdio</p>
                  <p className="text-xs text-muted-foreground italic">Clique para ver o mapa real</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-24 bg-primary">
        <div className="container mx-auto px-4 text-center space-y-8">
          <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter">Pronto para sua nova tatuagem?</h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">Não deixe seu sonho para depois. Nossos consultores estão prontos para te ajudar a tirar a ideia do papel.</p>
          <a
            href="https://wa.me/5511941457601"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-white text-primary px-12 py-5 rounded-full text-xl font-black hover:scale-110 transition-transform shadow-2xl"
          >
            <MessageSquare size={24} />
            FALAR COM UM ESPECIALISTA
          </a>
          <p className="text-white/60 text-sm">Resposta rápida via WhatsApp</p>
        </div>
      </section>
    </div>
  );
}
