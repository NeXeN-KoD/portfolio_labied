import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

const experiences = [
  {
    company: "DigiArch-Solution",
    title: "Développeur Full Stack",
    period: "Juin 2025 - Août 2025",
    responsibilities: [
      "Développement d’un site complet de location de véhicules en utilisant Spring Boot, React.js et MySQL.",
      "Conception et intégration d’un système de paiement sécurisé avec Spring Data JPA.",
      "Collaboration avec l’équipe pour assurer la cohérence entre le backend et le frontend.",
      "Mise en place de bonnes pratiques de développement et de tests unitaires."
    ]
  },
  {
    company: "Ministère de l’Économie et des Finances",
    title: "Stagiaire Développeur Web",
    period: "Juillet 2023 - Août 2023",
    responsibilities: [
      "Création d’un site vitrine en HTML/CSS présentant l’Université Internationale de Rabat et le ministère.",
      "Optimisation du code et amélioration de la performance d’affichage.",
      "Participation à la conception de l’interface utilisateur et à la mise en page responsive.",
      "Découverte du fonctionnement administratif et des besoins numériques du secteur public."
    ]
  },
  {
    company: "Projets Académiques UIR",
    title: "Développeur Full Stack & Mobile",
    period: "2023 - 2025",
    responsibilities: [
      "Développement d’une application de covoiturage (Spring Boot, React.js, React Native, SQL).",
      "Réalisation d’un système IoT de contrôle de barrière RFID avec déploiement Cloud (C++ / Python / Node.js).",
      "Création d’une application mobile de gestion des tâches (React Native, Firebase).",
      "Mise en place d’un projet de vote électronique sur blockchain privée (React.js, Hyperledger Besu, ngrok)."
    ]
  }
];

const Experience = () => {
  const [activeTab, setActiveTab] = useState(experiences[0].company);

  return (
    <section id="experience" className="min-h-screen flex items-center px-6 md:px-12 lg:px-24 py-20">
      <div className="max-w-4xl w-full">
        <h2 className="flex items-center text-3xl md:text-4xl font-bold text-foreground mb-12">
          <span className="section-number">02.</span>
          Où j'ai travaillé
          <div className="h-px bg-border flex-1 ml-8" />
        </h2>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="flex flex-col md:flex-row gap-8">
            <TabsList className="flex flex-row md:flex-col h-auto bg-transparent justify-start md:min-w-[200px] border-b md:border-b-0 md:border-l-2 border-border">
              {experiences.map((exp) => (
                <TabsTrigger
                  key={exp.company}
                  value={exp.company}
                  className="justify-start text-left px-4 py-3 font-mono text-sm data-[state=active]:bg-secondary/50 data-[state=active]:text-primary data-[state=active]:border-l-2 data-[state=active]:border-primary rounded-none"
                >
                  {exp.company}
                </TabsTrigger>
              ))}
            </TabsList>

            <div className="flex-1">
              {experiences.map((exp) => (
                <TabsContent key={exp.company} value={exp.company} className="mt-0">
                  <h3 className="text-xl font-semibold text-foreground mb-1">
                    {exp.title}{" "}
                    <span className="text-primary">@ {exp.company}</span>
                  </h3>
                  <p className="font-mono text-sm text-muted-foreground mb-6">
                    {exp.period}
                  </p>
                  <ul className="space-y-4">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex gap-3 text-muted-foreground">
                        <span className="text-primary mt-1 flex-shrink-0">▹</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </TabsContent>
              ))}
            </div>
          </div>
        </Tabs>
      </div>
    </section>
  );
};

export default Experience;
