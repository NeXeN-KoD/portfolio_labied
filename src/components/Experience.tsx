import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

const experiences = [
  {
    company: "Upstatement",
    title: "Lead Engineer",
    period: "Mai 2018 - Présent",
    responsibilities: [
      "Livrer du code de production de haute qualité pour divers projets clients",
      "Travailler avec différentes équipes de designers pour créer des expériences web modernes",
      "Développer et maintenir du code pour des sites clients principalement en React",
      "Effectuer des revues de code et fournir du mentorat aux développeurs juniors"
    ]
  },
  {
    company: "Apple",
    title: "UI Engineer",
    period: "Jan 2017 - Mai 2018",
    responsibilities: [
      "Développer des applications web interactives avec React et TypeScript",
      "Collaborer avec des designers pour implémenter des interfaces pixel-perfect",
      "Optimiser les applications pour une performance maximale",
      "Participer aux cérémonies agiles et aux planifications de sprint"
    ]
  },
  {
    company: "Scout Studio",
    title: "Developer",
    period: "Sep 2015 - Déc 2016",
    responsibilities: [
      "Contribuer au développement de projets web pour des clients variés",
      "Implémenter des designs responsives et accessibles",
      "Maintenir et améliorer le code existant",
      "Collaborer avec l'équipe pour respecter les délais des projets"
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
            <TabsList className="flex flex-row md:flex-col h-auto bg-transparent justify-start md:min-w-[150px] border-b md:border-b-0 md:border-l-2 border-border">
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
