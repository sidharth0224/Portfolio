import { useState } from "react";
import { ExternalLink, Github } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { Button } from "./ui/button";
import ProjectModal from "./ProjectModal";

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  demoLink: string;
  description: string;
  features: string[];
  technologies: string[];
}

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: "cureconnect",
      title: "CureConnect",
      subtitle: "Web-Based Appointment Booking Application using MERN Stack",
      demoLink: "https://cureconnectx.netlify.app/",
      description:
        "A comprehensive healthcare appointment booking platform built with the MERN stack, featuring secure payment integration and multi-panel management system.",
      features: [
        "Designed a user-friendly interface using React.js to streamline browsing and booking doctor appointments",
        "Built a backend with Express.js and Node.js for bookings, doctor management, and patient processing",
        "Integrated the Razorpay payment gateway to securely process payments for appointments",
        "Created an admin panel to efficiently manage doctors, appointments, and patient records",
        "Implemented a doctor panel with appointment management, profile updates, and dashboard insights",
      ],
      technologies: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Razorpay",
      ],
    },
    {
      id: "outfitx",
      title: "OutfitX",
      subtitle: "Online Store using MERN Stack",
      demoLink: "https://outfitx.netlify.app/",
      description:
        "A full-featured eCommerce platform for fashion retail, built with modern web technologies and secure payment processing.",
      features: [
        "Designed and implemented a complete eCommerce website using the MERN stack",
        "Developed the front-end with React.js for product display, shopping cart, and user authentication",
        "Built back-end APIs with Express.js and Node.js for product and cart management, and user functionalities",
        "Added secure payment processing with Stripe",
        "Integrated MongoDB to store and retrieve dynamic product and user data efficiently",
      ],
      technologies: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Stripe",
      ],
    },
  ];

  return (
    <section id="projects" className="py-20 bg-surface">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gradient">
              Featured Projects
            </h2>
            <p className="text-muted-foreground text-lg">
              Real-world applications built with modern technologies
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="bg-card border-border hover:border-primary/50 transition-all hover-glow-primary group overflow-hidden"
              >
                <CardHeader>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold group-hover:text-gradient transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {project.subtitle}
                    </p>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-muted-foreground line-clamp-3">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-md border border-primary/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="flex gap-4">
                  <Button
                    variant="default"
                    className="flex-1 gradient-primary"
                    onClick={() => setSelectedProject(project)}
                  >
                    View Details
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="border-primary text-primary hover:bg-primary/10"
                    asChild
                  >
                    <a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="View live demo"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
};

export default Projects;
