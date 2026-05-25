export default function Artists() {
  const artists = [
    { name: "Thiago Art", style: "Realismo Preto e Cinza", bio: "Com 12 anos de estrada, Thiago é referência nacional em realismo fotográfico.", img: "https://images.unsplash.com/photo-1568515045052-f9a854d70bfd" },
    { name: "Lana Moon", style: "Fine Line & Botânico", bio: "Especialista em traços finos e delicados, Lana cria designs exclusivos inspirados na natureza.", img: "https://images.unsplash.com/photo-1590201772218-35616f86e300" },
    { name: "Marco Ink", style: "Traditional & Blackwork", bio: "Marco traz a força do tradicional com um toque contemporâneo de blackwork.", img: "https://images.unsplash.com/photo-1533219057257-4bb9ed5d2cc6" },
  ];

  return (
    <div className="pt-32 pb-24 container mx-auto px-4">
      <div className="max-w-3xl mx-auto text-center space-y-6 mb-20">
        <h1 className="text-5xl md:text-7xl font-bold">Nossa Equipe</h1>
        <p className="text-muted-foreground text-lg">Conheça os artistas que dão vida às suas ideias. Cada um com sua especialidade e visão única.</p>
      </div>

      <div className="space-y-32">
        {artists.map((artist, i) => (
          <div key={i} className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center`}>
            <div className="flex-1 aspect-[4/5] w-full rounded-3xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
              <img src={`${artist.img}?q=80&w=800&auto=format&fit=crop`} alt={artist.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 space-y-6">
              <h2 className="text-4xl font-bold">{artist.name}</h2>
              <p className="text-primary font-bold text-xl uppercase tracking-widest">{artist.style}</p>
              <p className="text-muted-foreground text-lg leading-relaxed">{artist.bio}</p>
              <div className="pt-4">
                <a href="https://wa.me/5511941457601" target="_blank" className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-primary hover:text-white transition-colors">
                  VER TRABALHOS DE {artist.name.split(' ')[0].toUpperCase()}
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
