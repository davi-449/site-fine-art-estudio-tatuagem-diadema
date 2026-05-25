import { Shield, Sparkles, Gem, CheckCircle } from 'lucide-react';

export default function Piercing() {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-20">
          <h1 className="text-5xl md:text-7xl font-bold">Piercing & Joalheria</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Procedimentos seguros com joias de alto padrão para quem não abre mão da qualidade.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
          <img 
            src="https://images.unsplash.com/photo-1512413316925-fd4b93f31521?q=80&w=1000&auto=format&fit=crop" 
            alt="Piercing Joalheria" 
            className="rounded-3xl grayscale hover:grayscale-0 transition-all duration-700"
          />
          <div className="space-y-8">
            <h2 className="text-4xl font-bold">Excelência em cada perfuração</h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <Shield className="text-primary flex-shrink-0" size={28} />
                <p><span className="font-bold">Segurança Total:</span> Materiais 100% descartáveis e esterilização em autoclave de última geração.</p>
              </div>
              <div className="flex gap-4">
                <Gem className="text-primary flex-shrink-0" size={28} />
                <p><span className="font-bold">Joalheria Premium:</span> Trabalhamos exclusivamente com Titânio Grau Implante (ASTM F-136) e Ouro 18k.</p>
              </div>
              <div className="flex gap-4">
                <Sparkles className="text-primary flex-shrink-0" size={28} />
                <p><span className="font-bold">Design Exclusivo:</span> Curadoria de joias exclusivas para atualização e novas perfurações.</p>
              </div>
            </div>
            <a href="https://wa.me/5511941457601" target="_blank" className="inline-block bg-primary text-primary-foreground px-10 py-4 rounded-full font-black">
              CONSULTAR JOIAS DISPONÍVEIS
            </a>
          </div>
        </div>

        <div className="bg-secondary/30 rounded-3xl p-12">
          <h3 className="text-3xl font-bold mb-8 text-center">Nossos Diferenciais</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              "Técnica Free Hand",
              "Anestésicos Tópicos",
              "Acompanhamento Pós-Furo",
              "Joias com Rosca Interna",
              "Ambiente Clínico",
              "Agulhas Americanas"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-3 bg-background/50 p-4 rounded-xl">
                <CheckCircle className="text-primary" size={20} />
                <span className="font-medium">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
