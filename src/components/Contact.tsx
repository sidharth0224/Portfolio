import { Mail, Phone, Linkedin, Github, Download } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";

const Contact = () => {
  const contactInfo = [
    {
      icon: <Mail className="h-6 w-6" />,
      label: "Email",
      value: "sidharth0224@gmail.com",
      link: "mailto:sidharth0224@gmail.com",
      color: "primary",
    },
    {
      icon: <Phone className="h-6 w-6" />,
      label: "Phone",
      value: "+91 9392188622",
      link: "tel:+919392188622",
      color: "secondary",
    },
    {
      icon: <Linkedin className="h-6 w-6" />,
      label: "LinkedIn",
      value: "musthyapata-sidhartha",
      link: "https://www.linkedin.com/in/musthyapata-sidhartha-42612430b/",
      color: "accent",
    },
    {
      icon: <Github className="h-6 w-6" />,
      label: "GitHub",
      value: "sidharth0224",
      link: "https://github.com/sidharth0224",
      color: "primary",
    },
  ];

  return (
    <section id="contact" className="py-20 bg-surface">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gradient">
              Get In Touch
            </h2>
            <p className="text-muted-foreground text-lg">
              Let's connect and discuss how we can work together
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {contactInfo.map((contact, index) => (
              <Card
                key={index}
                className="bg-card border-border hover:border-primary/50 transition-all hover-glow-primary group"
              >
                <CardContent className="p-6">
                  <a
                    href={contact.link}
                    target={contact.link.startsWith("http") ? "_blank" : undefined}
                    rel={contact.link.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-4"
                  >
                    <div className="text-primary group-hover:scale-110 transition-transform">
                      {contact.icon}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground">
                        {contact.label}
                      </p>
                      <p className="font-semibold group-hover:text-primary transition-colors">
                        {contact.value}
                      </p>
                    </div>
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center space-y-6 pt-8">
            <p className="text-muted-foreground text-lg">
              Interested in working together? Download my resume or reach out directly!
            </p>
            <Button
              variant="default"
              size="lg"
              className="gradient-primary hover-glow-primary text-lg px-8"
              asChild
            >
              <a
                href="https://drive.google.com/file/d/1uYoj3t1e5CZl8kVOt3c8-eWw16NUHncZ/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download className="mr-2 h-5 w-5" />
                Download Resume
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
