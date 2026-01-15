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
            Bonjour ! Je m'appelle{" "}
            <span className="text-primary font-semibold">Abderrahmane Labied</span> et j'aime concevoir et développer des{" "}
            <span className="text-primary">solutions numériques innovantes</span> qui facilitent le quotidien.
            Mon intérêt pour le développement logiciel a commencé dès mes premières années d’études, quand j’ai décidé
            de créer ma première application universitaire.
          </p>

          <p>
            Aujourd’hui, en tant qu’
            <span className="text-primary">étudiant en dernière année de cycle ingénieur en génie informatique</span> à
            l’Université Internationale de Rabat, j’ai eu l’opportunité de travailler sur plusieurs projets concrets dans
            différents domaines : des{" "}
            <span className="text-primary">applications web et mobiles</span>, des{" "}
            <span className="text-primary">systèmes embarqués IoT</span>, jusqu’à des{" "}
            <span className="text-primary">solutions blockchain et cloud</span>.
          </p>

          <p>
            Mon objectif principal est de créer des{" "}
            <span className="text-primary">produits performants, accessibles et utiles</span>, tout en continuant à
            apprendre et à relever de nouveaux défis technologiques.
          </p>

          <p>Voici quelques technologies avec lesquelles j’ai travaillé récemment :</p>

          <ul className="grid grid-cols-2 gap-2 mt-4">
            {[
              "JavaScript (ES6+)",
              "React.js / React Native",
              "Spring Boot (Java)",
              "Node.js",
              "Python",
              "MySQL / PostgreSQL / Firebase",
            ].map((skill) => (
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
              src="/abd2.png"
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
