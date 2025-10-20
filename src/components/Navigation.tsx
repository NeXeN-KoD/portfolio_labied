import { useState, useEffect } from "react";

const navItems = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Work", href: "#work" },
  { name: "Contact", href: "#contact" },
];

const Navigation = () => {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => item.href.slice(1));
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const height = element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="hidden lg:flex fixed right-12 top-1/2 -translate-y-1/2 flex-col gap-6 z-50">
      {navItems.map((item, index) => (
        <a
          key={item.name}
          href={item.href}
          className={`group flex items-center gap-4 transition-smooth ${
            activeSection === item.href.slice(1) ? "active" : ""
          }`}
        >
          <span className="text-xs font-mono text-muted-foreground group-hover:text-primary transition-smooth">
            0{index + 1}
          </span>
          <div
            className={`h-px transition-all ${
              activeSection === item.href.slice(1)
                ? "w-16 bg-primary"
                : "w-8 bg-border group-hover:w-16 group-hover:bg-primary"
            }`}
          />
          <span className="text-xs font-medium text-foreground opacity-0 group-hover:opacity-100 transition-smooth">
            {item.name}
          </span>
        </a>
      ))}
    </nav>
  );
};

export default Navigation;
