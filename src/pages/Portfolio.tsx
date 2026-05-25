export default function Portfolio() {
  const categories = ["Todos", "Realismo", "Fine Line", "Blackwork", "Piercing"];
  const items = [
    { url: "https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28", category: "Realismo" },
    { url: "https://images.unsplash.com/photo-1550537687-c91072c4792d", category: "Fine Line" },
    { url: "https://images.unsplash.com/photo-1542332606-b3d8c61783b1", category: "Blackwork" },
    { url: "https://images.unsplash.com/photo-1562157873-818bc0726f68", category: "Piercing" },
    { url: "https://images.unsplash.com/photo-1611501275019-9b5cda994e8d", category: "Realismo" },
    { url: "https://images.unsplash.com/photo-1512413316925-fd4b93f31521", category: "Piercing" },
    { url: "https://images.unsplash.com/photo-1560707303-4e980ce876ad", category: "Blackwork" },
    { url: "https://images.unsplash.com/photo-1504198458649-012800d46321", category: "Fine Line" },
  ];

  return (
    <div className="pt-32 pb-24 container mx-auto px-4">
      <div className="text-center space-y-4 mb-16">
        <h1 className="text-5xl md:text-7xl font-bold">Galeria de Arte</h1>
        <p className="text-muted-foreground text-lg">Trabalhos autorais e personalizados realizados em nosso estúdio.</p>
      </div>

      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {categories.map(cat => (
          <button key={cat} className="px-6 py-2 rounded-full border border-white/10 hover:bg-primary transition-colors text-sm font-medium">
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item, i) => (
          <div key={i} className="group relative aspect-square overflow-hidden rounded-2xl bg-secondary">
            <img src={`${item.url}?q=80&w=600&auto=format&fit=crop`} alt="Portfolio" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
              <span className="text-white font-bold">{item.category}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
