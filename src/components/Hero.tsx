import { Github, Linkedin, Mail, Phone, Download } from "lucide-react";
import { Button } from "./ui/button";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }}></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "4s" }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8 fade-in">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold">
              Hi, I'm{" "}
              <span className="text-gradient animate-glow">
                Musthyapata Sidhartha
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground">
              Full Stack Developer
            </p>
          </div>

          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Detail-oriented Full Stack Developer with expertise in front-end and back-end
            technologies including React, Node.js, Express, MongoDB and RESTful APIs.
            Seeking to leverage my experience in developing scalable web applications,
            writing clean and efficient code, and optimizing user experiences. Adept at
            collaborating with cross-functional teams, utilizing Agile methodologies, and
            ensuring the delivery of high-quality, performant applications. Passionate
            about continuous learning and contributing to innovative projects to drive
            business success.
          </p>

          {/* Contact Links */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              variant="default"
              className="gradient-primary hover-glow-primary"
              asChild
            >
              <a
                href="https://drive.google.com/file/d/1uYoj3t1e5CZl8kVOt3c8-eWw16NUHncZ/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </a>
            </Button>

            <Button
              variant="outline"
              className="border-primary text-primary hover:bg-primary/10"
              asChild
            >
              <a href="#contact">
                <Mail className="mr-2 h-4 w-4" />
                Contact Me
              </a>
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-6 pt-4">
            <a
              href="https://github.com/sidharth0224"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="GitHub"
            >
              <Github className="h-6 w-6" />
            </a>
            <a
              href="https://www.linkedin.com/in/musthyapata-sidhartha-42612430b/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-secondary transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-6 w-6" />
            </a>
            <a
              href="mailto:sidharth0224@gmail.com"
              className="text-muted-foreground hover:text-accent transition-colors"
              aria-label="Email"
            >
              <Mail className="h-6 w-6" />
            </a>
            <a
              href="tel:+919392188622"
              className="text-muted-foreground hover:text-accent transition-colors"
              aria-label="Phone"
            >
              <Phone className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
