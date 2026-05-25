import { Mail, Phone, MapPin, Instagram, Facebook, MessageSquare } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-32 pb-24 container mx-auto px-4">
      <div className="text-center space-y-4 mb-20">
        <h1 className="text-5xl md:text-7xl font-bold">Vamos conversar?</h1>
        <p className="text-muted-foreground text-lg">Agende seu orçamento ou tire suas dúvidas com nossa equipe.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-secondary/30 p-8 rounded-3xl space-y-4">
              <Phone className="text-primary" size={32} />
              <h3 className="text-xl font-bold">Telefone</h3>
              <p className="text-muted-foreground">(11) 94145-7601</p>
            </div>
            <div className="bg-secondary/30 p-8 rounded-3xl space-y-4">
              <Mail className="text-primary" size={32} />
              <h3 className="text-xl font-bold">Email</h3>
              <p className="text-muted-foreground">contato@fineart.com.br</p>
            </div>
            <div className="bg-secondary/30 p-8 rounded-3xl space-y-4 md:col-span-2">
              <MapPin className="text-primary" size={32} />
              <h3 className="text-xl font-bold">Localização</h3>
              <p className="text-muted-foreground">Av. Alda, 123 - Centro, Diadema - SP, 09910-170</p>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Siga-nos nas redes</h3>
            <div className="flex gap-4">
              <a href="#" className="flex items-center gap-2 bg-secondary p-4 rounded-xl hover:bg-primary transition-colors">
                <Instagram /> @fineart.diadema
              </a>
              <a href="#" className="flex items-center gap-2 bg-secondary p-4 rounded-xl hover:bg-primary transition-colors">
                <Facebook /> /fineartdiadema
              </a>
            </div>
          </div>
        </div>

        <div className="bg-white text-black p-10 md:p-16 rounded-3xl space-y-8 flex flex-col justify-center items-center text-center">
          <MessageSquare size={80} className="text-primary" />
          <h2 className="text-4xl font-black tracking-tighter">O atendimento mais rápido é pelo WhatsApp</h2>
          <p className="text-lg opacity-70">Nossa equipe comercial atende de segunda a sábado em horário comercial.</p>
          <a
            href="https://wa.me/5511941457601"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-primary text-white py-5 rounded-full text-xl font-black hover:scale-105 transition-transform"
          >
            INICIAR AGENDAMENTO
          </a>
          <p className="text-xs uppercase tracking-widest font-bold opacity-40">Média de resposta: 15 minutos</p>
        </div>
      </div>
    </div>
  );
}
