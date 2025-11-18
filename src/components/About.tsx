import { MessageCircle, Zap } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const About = () => {
  const softSkills = [
    {
      icon: <MessageCircle className="h-8 w-8 text-primary" />,
      title: "Communication",
      description: "Clear and effective verbal and written communication skills",
    },
    {
      icon: <Zap className="h-8 w-8 text-secondary" />,
      title: "Adaptability",
      description: "Ability to learn new technologies quickly and adapt to changing requirements",
    },
  ];

  const hobbies = [
    "Learning New Skills",
    "Playing Cricket",
    "Playing Table Tennis",
    "Playing Chess",
  ];

  return (
    <section id="about" className="py-20 bg-surface">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center space-y-4 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gradient">
              About Me
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A passionate developer focused on building impactful web applications
            </p>
          </div>

          {/* Soft Skills */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-center">Soft Skills</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {softSkills.map((skill, index) => (
                <Card
                  key={index}
                  className="bg-card border-border hover:border-primary/50 transition-all hover-glow-primary"
                >
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center gap-4">
                      {skill.icon}
                      <h4 className="text-xl font-semibold">{skill.title}</h4>
                    </div>
                    <p className="text-muted-foreground">{skill.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Hobbies */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-center">Hobbies & Interests</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {hobbies.map((hobby, index) => (
                <div
                  key={index}
                  className="px-6 py-3 bg-muted rounded-full border border-border hover:border-accent hover:text-accent transition-all cursor-default"
                >
                  {hobby}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
