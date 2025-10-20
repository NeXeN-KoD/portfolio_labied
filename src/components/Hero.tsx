import { Github, Linkedin, Mail } from "lucide-react";
import { Button } from "./ui/button";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-24">
      <div className="max-w-4xl w-full animate-fade-in">
        <p className="font-mono text-primary mb-5 text-sm md:text-base">
          Bonjour, je suis
        </p>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-foreground mb-4">
          Votre Nom.
        </h1>
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-muted-foreground mb-8">
          Je crée des expériences digitales.
        </h2>
        <p className="text-muted-foreground text-base md:text-lg max-w-2xl mb-12 leading-relaxed">
          Je suis un développeur full-stack spécialisé dans la création d'applications 
          web exceptionnelles. Actuellement, je me concentre sur la création de produits 
          accessibles et centrés sur l'humain.
        </p>
        
        <div className="flex gap-4 mb-12">
          <Button 
            variant="outline" 
            size="lg"
            className="border-primary text-primary hover:bg-primary/10 font-mono"
            asChild
          >
            <a href="#contact">Me contacter</a>
          </Button>
        </div>

        <div className="flex gap-6">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-smooth hover:-translate-y-1"
          >
            <Github className="w-6 h-6" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-smooth hover:-translate-y-1"
          >
            <Linkedin className="w-6 h-6" />
          </a>
          <a
            href="mailto:contact@example.com"
            className="text-muted-foreground hover:text-primary transition-smooth hover:-translate-y-1"
          >
            <Mail className="w-6 h-6" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
