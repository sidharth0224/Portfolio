import { Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-border bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-muted-foreground text-sm flex items-center gap-2">
              © {currentYear} Musthyapata Sidhartha. Built with
              <Heart className="h-4 w-4 text-primary fill-primary" />
              and React
            </p>
            
            <div className="flex items-center gap-6">
              <a
                href="#home"
                className="text-muted-foreground hover:text-primary transition-colors text-sm"
              >
                Back to Top
              </a>
              <a
                href="https://drive.google.com/file/d/1uYoj3t1e5CZl8kVOt3c8-eWw16NUHncZ/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors text-sm"
              >
                Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
