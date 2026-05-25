export default function Care() {
  const sections = [
    {
      title: "Pós-Tatuagem",
      tips: [
        "Mantenha o plástico/curativo pelo tempo recomendado pelo seu artista.",
        "Lave com sabonete neutro 2 a 3 vezes ao dia.",
        "Aplique uma camada fina da pomada recomendada.",
        "NÃO remova casquinhas ou coce a região.",
        "Evite sol direto, piscina, mar e sauna por 30 dias."
      ]
    },
    {
      title: "Pós-Piercing",
      tips: [
        "Limpe a área com soro fisiológico 2 vezes ao dia.",
        "NÃO gire ou mova a joia desnecessariamente.",
        "Evite dormir sobre a perfuração nos primeiros meses.",
        "Não use álcool, água oxigenada ou pomadas não recomendadas.",
        "Mantenha o cabelo longe e limpo da área perfurada."
      ]
    }
  ];

  return (
    <div className="pt-32 pb-24 container mx-auto px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h1 className="text-5xl md:text-7xl font-bold">Guia de Cuidados</h1>
          <p className="text-muted-foreground text-lg">A arte é nossa, mas a conservação é sua. Siga estas orientações para uma cicatrização perfeita.</p>
        </div>

        <div className="space-y-12">
          {sections.map((section, i) => (
            <div key={i} className="bg-secondary/30 rounded-3xl p-8 md:p-12 border border-white/5">
              <h2 className="text-3xl font-bold mb-8 flex items-center gap-4">
                <span className="w-8 h-1 bg-primary"></span>
                {section.title}
              </h2>
              <ul className="space-y-6">
                {section.tips.map((tip, j) => (
                  <li key={j} className="flex items-start gap-4 text-lg text-muted-foreground leading-relaxed">
                    <span className="text-primary font-bold">{j + 1}.</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-primary/10 border border-primary/20 p-8 rounded-2xl text-center">
          <p className="font-bold text-xl mb-4">Qualquer dúvida ou sinal de alerta?</p>
          <a href="https://wa.me/5511941457601" target="_blank" className="text-primary font-black text-2xl hover:underline">
            CHAME NOSSA EQUIPE IMEDIATAMENTE
          </a>
        </div>
      </div>
    </div>
  );
}
