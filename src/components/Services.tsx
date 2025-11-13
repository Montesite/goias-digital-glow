import { FileText, Calculator, Users, TrendingUp, Shield, ClipboardCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import serviceTax from "@/assets/service-tax.jpg";
import serviceConsulting from "@/assets/service-consulting.jpg";
import servicePartnership from "@/assets/service-partnership.jpg";
import serviceAccounting from "@/assets/service-accounting.jpg";
import serviceHr from "@/assets/service-hr.jpg";
import serviceCompliance from "@/assets/service-compliance.jpg";

const Services = () => {
  const services = [
    {
      icon: FileText,
      title: "Contabilidade empresarial",
      description: "Gestão completa da contabilidade da sua empresa com segurança e conformidade fiscal.",
      image: serviceAccounting,
    },
    {
      icon: Calculator,
      title: "Consultoria tributária",
      description: "Planejamento tributário eficiente para reduzir custos e maximizar resultados.",
      image: serviceTax,
    },
    {
      icon: Users,
      title: "Departamento pessoal",
      description: "Gestão de folha de pagamento, encargos trabalhistas e benefícios.",
      image: serviceHr,
    },
    {
      icon: TrendingUp,
      title: "Consultoria financeira",
      description: "Análise e planejamento financeiro para crescimento sustentável do seu negócio.",
      image: serviceConsulting,
    },
    {
      icon: Shield,
      title: "Compliance e auditoria",
      description: "Garantia de conformidade legal e revisão de processos contábeis.",
      image: serviceCompliance,
    },
    {
      icon: ClipboardCheck,
      title: "Abertura de empresas",
      description: "Suporte completo para abertura e legalização do seu negócio.",
      image: servicePartnership,
    },
  ];

  return (
    <section id="services" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Nossos serviços
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Soluções contábeis completas para atender todas as necessidades do seu negócio
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <Card
              key={index}
              className="border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in overflow-hidden"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <CardContent className="pt-6 space-y-4">
                <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center">
                  <service.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
