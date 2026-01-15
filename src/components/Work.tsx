import { ExternalLink, Github } from "lucide-react";
import { Card } from "./ui/card";

const projects = [
  {
    title: "Application de Covoiturage",
    description:
      "Plateforme de covoiturage composée d’une application web pour l’administration et d’applications mobiles pour les conducteurs et les clients. Permet la gestion des trajets, des réservations et du paiement, avec une architecture connectée via API REST.",
    tech: ["Spring Boot", "React.js", "React Native", "MySQL"],
    github: "https://github.com/abderrahmane/covoiturage",
    external: "https://example.com/covoiturage",
    image: "/covoiturage.jpg", // Mets ton image dans public/covoiturage.jpg
  },
  {
    title: "Site de Location de Véhicules",
    description:
      "Développement d’un site complet de location de véhicules avec gestion des véhicules, des réservations, du paiement et d’un tableau de bord administrateur. Architecture client-serveur avec une communication fluide entre le backend et le frontend.",
    tech: ["Spring Boot", "React.js", "MySQL"],
    github: "https://github.com/abderrahmane/location-vehicules",
    external: "https://example.com/location",
    image: "/location.png", // Image dans public/location.jpg
  },
  {
    title: "Application de Gestion de Tâches",
    description:
      "Application mobile intuitive pour la gestion des tâches quotidiennes avec ajout, modification, suppression et synchronisation en temps réel grâce à Firebase. Interface moderne et fluide développée avec React Native.",
    tech: ["React Native", "Firebase"],
    github: "https://github.com/abderrahmane/gestion-taches",
    external: "https://example.com/gestion-taches",
    image: "/tasks.jpg", // Image dans public/tasks.jpg
  },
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
              {/* Image du projet */}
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
                    className="w-full h-auto object-cover rounded-lg shadow-md"
                  />
                </a>
              </div>

              {/* Description du projet */}
              <div
                className={`md:col-span-6 ${
                  idx % 2 === 1 ? "md:col-start-1 md:row-start-1" : "md:col-start-7"
                }`}
              >
                <p className="font-mono text-primary text-sm mb-2">
                  Projet Développé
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
