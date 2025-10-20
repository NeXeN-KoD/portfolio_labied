const About = () => {
  const skills = [
    "JavaScript (ES6+)",
    "TypeScript",
    "React",
    "Node.js",
    "Python",
    "PostgreSQL"
  ];

  return (
    <section id="about" className="min-h-screen flex items-center px-6 md:px-12 lg:px-24 py-20">
      <div className="max-w-4xl w-full">
        <h2 className="flex items-center text-3xl md:text-4xl font-bold text-foreground mb-12">
          <span className="section-number">01.</span>
          À propos de moi
          <div className="h-px bg-border flex-1 ml-8" />
        </h2>

        <div className="grid md:grid-cols-[2fr,1fr] gap-12">
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Bonjour ! Je m'appelle <span className="text-primary">Votre Nom</span> et j'aime créer 
              des choses qui vivent sur Internet. Mon intérêt pour le développement web a commencé 
              en 2015 quand j'ai décidé d'essayer de créer mon premier site web.
            </p>
            <p>
              Aujourd'hui, j'ai eu le privilège de travailler dans{" "}
              <span className="text-primary">une agence de publicité</span>,{" "}
              <span className="text-primary">une start-up</span>, et{" "}
              <span className="text-primary">une grande entreprise</span>. Mon objectif principal 
              est de créer des produits accessibles et des expériences digitales inclusives.
            </p>
            <p>
              Voici quelques technologies avec lesquelles j'ai travaillé récemment :
            </p>

            <ul className="grid grid-cols-2 gap-2 mt-4">
              {skills.map((skill) => (
                <li key={skill} className="flex items-center gap-2 font-mono text-sm">
                  <span className="text-primary">▹</span>
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative group">
            <div className="relative z-10 rounded overflow-hidden border-2 border-primary/30 group-hover:border-primary transition-smooth">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
                alt="Profile"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-smooth"
              />
            </div>
            <div className="absolute inset-0 border-2 border-primary rounded translate-x-4 translate-y-4 -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-smooth" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
