import { Code, Database, GitBranch, Layers } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const Skills = () => {
  const skillCategories = [
    {
      icon: <Code className="h-6 w-6" />,
      title: "Programming Skills",
      skills: ["Java", "JavaScript", "C", "Python"],
      color: "primary",
    },
    {
      icon: <Layers className="h-6 w-6" />,
      title: "Web Designing Tools",
      skills: ["React-JS", "Node-JS", "Express-JS", "HTML", "CSS"],
      color: "secondary",
    },
    {
      icon: <Database className="h-6 w-6" />,
      title: "Databases",
      skills: ["MySQL", "MongoDB"],
      color: "accent",
    },
    {
      icon: <GitBranch className="h-6 w-6" />,
      title: "Version Control",
      skills: ["Git & GitHub"],
      color: "primary",
    },
  ];

  const additionalSkills = [
    "Problem Solving",
    "Data Structures and Algorithms",
    "RESTful APIs",
    "Object-Oriented Programming (OOP)",
  ];

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gradient">
              Skills & Technologies
            </h2>
            <p className="text-muted-foreground text-lg">
              My technical toolkit for building modern web applications
            </p>
          </div>

          {/* Main Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillCategories.map((category, index) => (
              <Card
                key={index}
                className="bg-card border-border hover:border-primary/50 transition-all hover-glow-primary group"
              >
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-3 text-primary">
                    {category.icon}
                    <h3 className="font-semibold text-lg">{category.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-muted text-sm rounded-md border border-border group-hover:border-primary/30 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Additional Skills */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-center">Additional Skills</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {additionalSkills.map((skill, index) => (
                <div
                  key={index}
                  className="px-6 py-3 bg-muted rounded-full border border-primary/30 hover:bg-primary/10 hover:border-primary transition-all cursor-default"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
