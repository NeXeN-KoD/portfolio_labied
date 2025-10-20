import { Button } from "./ui/button";

const Contact = () => {
  return (
    <section id="contact" className="min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-24 py-20">
      <div className="max-w-2xl w-full text-center">
        <p className="font-mono text-primary text-sm mb-4">04. Et maintenant ?</p>
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
          Restons en contact
        </h2>
        <p className="text-muted-foreground text-lg leading-relaxed mb-12">
          Je suis actuellement à la recherche de nouvelles opportunités. 
          Que vous ayez une question ou que vous vouliez simplement dire bonjour, 
          ma boîte de réception est toujours ouverte. Je ferai de mon mieux pour vous répondre !
        </p>
        <Button 
          size="lg"
          variant="outline"
          className="border-primary text-primary hover:bg-primary/10 font-mono px-8 py-6 text-base"
          asChild
        >
          <a href="mailto:contact@example.com">
            Dites bonjour
          </a>
        </Button>
      </div>
    </section>
  );
};

export default Contact;
