import { GraduationCap, Award } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const Education = () => {
  const education = [
    {
      institution: "Neil Gogte Institute Of Technology",
      degree: "B.E - Computer Science Engineering",
      duration: "2021 – 2025",
      score: "CGPA: 7.8/10",
      location: "Hyderabad, Telangana",
    },
    {
      institution: "Fiitjee Junior College",
      degree: "Intermediate, TSBIE",
      duration: "2019 – 2021",
      score: "Percentage: 91%",
      location: "Hyderabad, Telangana",
    },
    {
      institution: "Dilshukhnagar Public School",
      degree: "Class 10th, SSC",
      duration: "2018 – 2019",
      score: "GPA: 9.3/10",
      location: "Hyderabad, Telangana",
    },
  ];

  const certifications = [
    {
      title: "Bharat Dynamics Limited (BDL) Internship Certificate",
      description: "Industrial training and internship certification",
      link: "#",
    },
    {
      title: "Java HackerRank Certificate",
      description: "Certified Java proficiency on HackerRank platform",
      link: "https://www.hackerrank.com/certificates/c66698d1ed90",
    },
  ];

  return (
    <section id="education" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center space-y-4 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gradient">
              Education & Certifications
            </h2>
            <p className="text-muted-foreground text-lg">
              My academic background and professional certifications
            </p>
          </div>

          {/* Education Timeline */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold flex items-center gap-2">
              <GraduationCap className="h-6 w-6 text-primary" />
              Education
            </h3>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <Card
                  key={index}
                  className="bg-card border-border hover:border-primary/50 transition-all hover-glow-primary relative overflow-hidden"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-0 top-6 w-1 h-full bg-primary/20"></div>
                  <div className="absolute left-0 top-6 w-3 h-3 bg-primary rounded-full -translate-x-1"></div>

                  <CardContent className="p-6 pl-10 space-y-2">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                      <h4 className="text-xl font-bold">{edu.institution}</h4>
                      <span className="text-sm text-muted-foreground">
                        {edu.duration}
                      </span>
                    </div>
                    <p className="text-muted-foreground">{edu.degree}</p>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-primary font-semibold">
                        {edu.score}
                      </span>
                      <span className="text-muted-foreground">
                        {edu.location}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold flex items-center gap-2">
              <Award className="h-6 w-6 text-secondary" />
              Certifications
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {certifications.map((cert, index) => (
                <Card
                  key={index}
                  className="bg-card border-border hover:border-secondary/50 transition-all hover-glow-secondary group"
                >
                  <CardContent className="p-6 space-y-3">
                    <h4 className="text-lg font-bold group-hover:text-secondary transition-colors">
                      {cert.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {cert.description}
                    </p>
                    {cert.link !== "#" && (
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-secondary hover:underline"
                      >
                        View Certificate
                        <Award className="h-4 w-4" />
                      </a>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
