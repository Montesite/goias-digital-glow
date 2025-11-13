import { Mail, Phone, MapPin, Instagram, Clock } from "lucide-react";

const Footer = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Sobre */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">GC</span>
              </div>
              <span className="font-bold text-lg">Goiás Contadores</span>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Soluções contábeis e administrativas com honestidade, responsabilidade e profissionalismo.
            </p>
          </div>

          {/* Links Rápidos */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Links rápidos</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection("hero")}
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
                >
                  Início
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("about")}
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
                >
                  Sobre nós
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("services")}
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
                >
                  Serviços
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
                >
                  Contato
                </button>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contato</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:6232050431"
                  className="flex items-start space-x-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
                >
                  <Phone className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>(62) 3205-0431</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:contato@goiascontadores.com.br"
                  className="flex items-start space-x-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
                >
                  <Mail className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>contato@goiascontadores.com.br</span>
                </a>
              </li>
              <li>
                <div className="flex items-start space-x-2 text-primary-foreground/80 text-sm">
                  <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <span>Rua J-16 QD20 LT02 SALA 02, Setor Papillon Park, Aparecida de Goiânia - GO</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Horário e Redes */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Horário de atendimento</h3>
            <div className="flex items-start space-x-2 text-primary-foreground/80 text-sm mb-6">
              <Clock className="h-4 w-4 mt-0.5 flex-shrink-0" />
              <div>
                <p>Segunda a Sexta</p>
                <p className="font-semibold text-primary-foreground">8h às 18h</p>
              </div>
            </div>
            
            <h3 className="font-semibold text-lg mb-4">Redes sociais</h3>
            <a
              href="https://www.instagram.com/goiascontadores/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors"
            >
              <Instagram className="h-5 w-5" />
              <span className="text-sm">@goiascontadores</span>
            </a>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="text-center text-primary-foreground/80 text-sm">
            <p>&copy; {new Date().getFullYear()} Goiás Contadores - CNPJ: 49.308.160/0001-91</p>
            <p className="mt-2">Todos os direitos reservados.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
