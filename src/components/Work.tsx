import { ExternalLink, Github } from "lucide-react";
import { Card } from "./ui/card";

const projects = [
  {
    title: "Application de Streaming Spotify",
    description: "Une application web qui permet aux utilisateurs de visualiser leurs statistiques Spotify, leurs playlists et leurs artistes préférés. Inclut également des recommandations personnalisées.",
    tech: ["React", "Node.js", "Spotify API", "Express"],
    github: "https://github.com",
    external: "https://example.com",
    image: "https://images.unsplash.com/photo-1611339555312-e607c8352fd7?w=600&h=400&fit=crop"
  },
  {
    title: "Plateforme E-commerce",
    description: "Plateforme e-commerce complète avec panier d'achat, paiement, gestion des commandes et tableau de bord administrateur.",
    tech: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
    github: "https://github.com",
    external: "https://example.com",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=600&h=400&fit=crop"
  },
  {
    title: "Application de Gestion de Tâches",
    description: "Application collaborative de gestion de tâches avec fonctionnalités en temps réel, calendrier intégré et notifications.",
    tech: ["React", "Firebase", "Tailwind CSS", "TypeScript"],
    github: "https://github.com",
    external: "https://example.com",
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600&h=400&fit=crop"
  }
];

const Work = () => {
  return (
    <section id="work" className="min-h-screen flex items-center px-6 md:px-12 lg:px-24 py-20">
      <div className="max-w-5xl w-full">
        <h2 className="flex items-center text-3xl md:text-4xl font-bold text-foreground mb-12">
          <span className="section-number">03.</span>
          Mes projets
          <div className="h-px bg-border flex-1 ml-8" />
        </h2>

        <div className="space-y-24">
          {projects.map((project, idx) => (
            <div
              key={project.title}
              className={`grid md:grid-cols-12 gap-4 items-center ${
                idx % 2 === 1 ? "md:text-right" : ""
              }`}
            >
              <div
                className={`md:col-span-7 relative group ${
                  idx % 2 === 1 ? "md:col-start-6" : ""
                }`}
              >
                <a
                  href={project.external}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block relative rounded overflow-hidden"
                >
                  <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-smooth z-10" />
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-auto"
                  />
                </a>
              </div>

              <div
                className={`md:col-span-6 ${
                  idx % 2 === 1 ? "md:col-start-1 md:row-start-1" : "md:col-start-7"
                }`}
              >
                <p className="font-mono text-primary text-sm mb-2">
                  Projet Featured
                </p>
                <h3 className="text-2xl font-bold text-foreground mb-4 hover:text-primary transition-smooth">
                  <a href={project.external} target="_blank" rel="noopener noreferrer">
                    {project.title}
                  </a>
                </h3>

                <Card className="p-6 mb-4 bg-secondary border-border hover:shadow-lg transition-smooth">
                  <p className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                </Card>

                <ul
                  className={`flex flex-wrap gap-4 font-mono text-sm text-muted-foreground mb-4 ${
                    idx % 2 === 1 ? "md:justify-end" : ""
                  }`}
                >
                  {project.tech.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>

                <div
                  className={`flex gap-4 ${
                    idx % 2 === 1 ? "md:justify-end" : ""
                  }`}
                >
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:text-primary transition-smooth"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href={project.external}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:text-primary transition-smooth"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
