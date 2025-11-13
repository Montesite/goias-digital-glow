import { Target, Eye, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import aboutTeam from "@/assets/about-team.jpg";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Nossos valores",
      description: "Honestidade e ética nos negócios, responsabilidade com agilidade, profissionalismo com segurança e transparência.",
    },
    {
      icon: Eye,
      title: "Nossa visão",
      description: "Ser uma organização contábil referencial na Região de Aparecida de Goiânia e Goiânia, consolidando e expandindo o reconhecimento pelo profissionalismo, ética e qualidade nos serviços que prestamos.",
    },
    {
      icon: Target,
      title: "Nossa missão",
      description: "Oferecer aos nossos clientes, praticidade e agilidade nas soluções contábeis e administrativas. Buscando constantemente a melhoria na qualidade dos serviços prestados para orientar o empreendedor a gerir seu patrimônio.",
    },
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Sobre nós
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Conheça os valores que guiam nosso trabalho e nosso compromisso com a excelência
          </p>
        </div>

        <div className="mb-16 max-w-5xl mx-auto">
          <img 
            src={aboutTeam} 
            alt="Equipe de contadores em reunião profissional" 
            className="w-full h-[400px] object-cover rounded-2xl shadow-lg"
          />
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {values.map((item, index) => (
            <Card
              key={index}
              className="border-border hover:shadow-lg transition-shadow duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="pt-6 space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <item.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-center text-foreground">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-center leading-relaxed">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
