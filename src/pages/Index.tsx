import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Code2, 
  Palette, 
  Database, 
  Smartphone, 
  Mail, 
  Linkedin
} from "lucide-react";

const Index = () => {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "skills", "projects", "contact"];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Sticky Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold tracking-tight">
              <span className="text-primary">Portfolio</span>
            </h1>
            <div className="flex gap-8">
              {["Home", "About", "Skills", "Projects", "Contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    activeSection === item.toLowerCase()
                      ? "text-primary"
                      : "text-muted-foreground"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="container mx-auto text-center animate-fade-in">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight">
            <span className="text-primary">Lekasri K</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            Crafting exceptional digital experiences with clean code and beautiful design
          </p>
          <Button
            size="lg"
            onClick={() => scrollToSection("contact")}
            className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-glow-md hover:shadow-glow-lg transition-all duration-300 text-lg px-8 py-6"
          >
            Get In Touch
          </Button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6">
        <div className="container mx-auto max-w-4xl animate-slide-up">
          <h2 className="text-5xl font-bold mb-12 text-center">
            About <span className="text-primary">Me</span>
          </h2>
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              Electronics and Communication Engineering student in 4th year with a strong foundation in circuits, communication
              systems, and programming. Passionate about technology with hands-on interest in coding and frontend development.
              Skilled in problem-solving, teamwork, and adapting to new tools. Eager to contribute effectively in both electronics and
              software development roles.
            </p>
            <p>
              I have a keen passion for UI/UX design, focusing on creating intuitive and visually appealing interfaces that enhance user experience.
              As a fresher, I'm excited to bring fresh perspectives and dedication to impactful projects.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32 px-6 bg-secondary/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-5xl font-bold mb-16 text-center">
            <span className="text-primary">Skills</span> & Expertise
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Code2, name: "Frontend Development", desc: "HTML, CSS, Bootstrap" },
              { icon: Database, name: "Backend Development", desc: "Java, C++" },
              { icon: Palette, name: "UI/UX Design", desc: "Adobe XD, Figma" },
              { icon: Smartphone, name: "Responsive Design", desc: "Progressive" },
            ].map((skill, index) => (
              <div
                key={index}
                className="bg-card border border-border p-8 hover:border-primary hover:shadow-glow-sm transition-all duration-300 group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <skill.icon className="w-12 h-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold mb-2">{skill.name}</h3>
                <p className="text-sm text-muted-foreground">{skill.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 px-6">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-5xl font-bold mb-16 text-center">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Line Following Robot",
              },
              {
                title: "Ecommerce Platform",
              },
              {
                title: "Deep Learning Based Automatic Number Plate Recognition and Gate Control System",
              },
            ].map((project, index) => (
              <div
                key={index}
                className="bg-card border border-border p-8 hover:border-primary hover:shadow-glow-md hover:-translate-y-2 transition-all duration-300 group"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 bg-secondary/30">
        <div className="container mx-auto max-w-2xl">
          <h2 className="text-5xl font-bold mb-12 text-center">
            Get In <span className="text-primary">Touch</span>
          </h2>
          <form className="space-y-6">
            <div>
              <Input
                placeholder="Your Name"
                className="bg-background border-border focus:border-primary h-14 text-lg"
              />
            </div>
            <div>
              <Input
                type="email"
                placeholder="Your Email"
                className="bg-background border-border focus:border-primary h-14 text-lg"
              />
            </div>
            <div>
              <Textarea
                placeholder="Your Message"
                rows={6}
                className="bg-background border-border focus:border-primary text-lg resize-none"
              />
            </div>
            <Button
              type="submit"
              size="lg"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-glow-md hover:shadow-glow-lg transition-all duration-300 h-14 text-lg"
            >
              Send Message
            </Button>
          </form>

          {/* Social Links */}
          <div className="flex justify-center gap-6 mt-16">
            {[
              { icon: Linkedin, href: "#" },
              { icon: Mail, href: "#" },
            ].map((social, index) => (
              <a
                key={index}
                href={social.href}
                className="w-12 h-12 border border-border hover:border-primary flex items-center justify-center hover:shadow-glow-sm transition-all duration-300 group"
              >
                <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
        </div>
      </footer>
    </div>
  );
};

export default Index;
