import { useState, useEffect } from "react";
import React from "react";
import {
  ExternalLink,
  Code,
  Palette,
  Database,
  Smartphone,
  Sparkles,
  Github,
  Linkedin,
  Mail,
  Sun,
  Moon,
} from "lucide-react";
import "./App.css";

// مكونات بديلة لـ Button و Card إذا لم تكن تستخدم Shadcn/ui
const Button = ({ children, onClick, className }) => (
  <button className={`p-4 rounded-full ${className}`} onClick={onClick}>
    {children}
  </button>
);
const Card = ({ children, className }) => (
  <div className={`rounded-xl p-4 ${className}`}>{children}</div>
);
const CardContent = ({ children, className }) => (
  <div className={`p-2 ${className}`}>{children}</div>
);

const skills = [
  { name: "HTML", icon: Code },
  { name: "CSS", icon: Palette },
  { name: "JavaScript", icon: Code },
  { name: "TypeScript", icon: Code },
  { name: "Bootstrap", icon: Palette },
  { name: "Tailwind CSS", icon: Palette },
  { name: "React.js", icon: Code },
  { name: "React Redux Toolkit", icon: Database },
  { name: "React Query", icon: Database },
  { name: "API Integration", icon: Database },
  { name: "Context API", icon: Code },
  { name: "Responsive Design", icon: Smartphone },
];

const projects = [
  {
    title: "Webmaster Task 1",
    url: "https://asmaa-ahmed146.github.io/webmaster_task1/",
    description: "A professional web development project showcasing modern design principles.",
  },
  {
    title: "E-commerce Store",
    url: "https://asmaa-ahmed146.github.io/3challenge/#",
    description: "Full-featured e-commerce application with shopping cart functionality.",
  },
  {
    title: "Webmaster Task 3",
    url: "https://asmaa-ahmed146.github.io/webmaster_task3/",
    description: "Advanced web development project demonstrating technical expertise.",
  },
  {
    title: "Add to Cart App",
    url: "https://asmaa-ahmed146.github.io/add_tocart/",
    description: "Interactive shopping cart application with dynamic functionality.",
  },
  {
    title: "Notes App",
    url: "https://asmaa-ahmed146.github.io/Notes/",
    description: "Note-taking application with local storage and intuitive interface.",
  },
  {
    title: "Image Search Gallery",
    url: "https://asmaa-ahmed146.github.io/Image-search-gallery/",
    description: "Dynamic image gallery with search functionality and API integration.",
  },
  {
    title: "React To-Do List",
    url: "https://react-to-do-list-self-seven.vercel.app/",
    description: "Modern React-based task management application.",
  },
];

const TypewriterText = ({ text, delay = 100 }) => {
  const [displayText, setDisplayText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + text[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }, delay);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, text, delay]);

  return <span>{displayText}</span>;
};

// تم تحديث الألوان هنا لتتناسب مع الثيم الكحلي
const StarsBackground = ({ isDarkMode }) => {
  const [stars, setStars] = useState([]);

  useEffect(() => {
    if (isDarkMode) {
      const generateStars = () => {
        const newStars = Array.from({ length: 50 }, (_, i) => ({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 2 + 0.5,
          opacity: Math.random() * 0.8 + 0.2,
        }));
        setStars(newStars);
      };
      generateStars();
    } else {
      setStars([]);
    }
  }, [isDarkMode]);

  if (!isDarkMode) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute bg-white rounded-full animate-pulse"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.opacity,
            animationDelay: `${Math.random() * 3}s`,
          }}
        />
      ))}
      <div className="absolute top-1/4 left-0 w-2 h-2 bg-primary rounded-full animate-shooting-star" style={{ backgroundColor: 'var(--primary)' }}>
        <div className="absolute inset-0 bg-primary rounded-full blur-sm animate-pulse" style={{ backgroundColor: 'var(--primary)' }}></div>
      </div>
    </div>
  );
};

export default function Portfolio() {
  const [isVisible, setIsVisible] = useState(false);
  const [clickedCards, setClickedCards] = useState(new Set());
  const [showSkillsAction, setShowSkillsAction] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const handleCardClick = (index, url) => {
    setClickedCards((prev) => new Set(prev).add(index));
    setTimeout(() => {
      setClickedCards((prev) => {
        const newSet = new Set(prev);
        newSet.delete(index);
        return newSet;
      });
    }, 2000);
    window.open(url, "_blank");
  };

  const triggerSkillsShowcase = () => {
    setShowSkillsAction(true);
    setTimeout(() => setShowSkillsAction(false), 3000);
  };

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  return (
    <div className={`min-h-screen font-sans bg-background text-foreground ${isDarkMode ? 'dark' : ''}`}>
      {/* زر تبديل الوضع الليلي/النهاري */}
      <button
        onClick={toggleDarkMode}
        className="fixed top-4 right-4 z-50 p-3 rounded-full bg-card text-foreground shadow-lg hover:bg-card/80 transition-all duration-300"
      >
        {isDarkMode ? <Sun className="w-6 h-6 text-primary" /> : <Moon className="w-6 h-6 text-primary" />}
      </button>

      {/* قسم المقدمة */}
      <section className="relative overflow-hidden py-20 px-4 sm:px-6 lg:px-8">
        <StarsBackground isDarkMode={isDarkMode} />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div
            className={`transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <h1 className="text-4xl sm:text-6xl font-bold text-foreground mb-6">
              Hi, I'm{" "}
              <span className="text-primary">
                <TypewriterText text="Asmaa Ahmed Hamed" delay={150} />
              </span>
            </h1>
            <p className="text-xl sm:text-2xl text-muted-foreground mb-8">
              Front-End Developer specializing in React.js, TypeScript, and modern web technologies
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                className="bg-primary hover:bg-primary/80 text-primary-foreground transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-primary/25"
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              >
                View My Projects
              </Button>
              <Button
                className="border-primary flex text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 transform hover:scale-105 bg-transparent border"
                onClick={triggerSkillsShowcase}
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Showcase Skills
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* قسم المهارات */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-foreground mb-12">Technical Skills</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <div
                  key={skill.name}
                  className={`transition-all duration-500 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <Card
                    className={`group hover:shadow-xl hover:shadow-primary/20 transition-all duration-300 transform hover:-translate-y-2 bg-card/80 backdrop-blur-sm border-2 border-primary/30 hover:border-primary/60 rounded-full ${
                      showSkillsAction ? "skills-showcase gold-glow" : ""
                    }`}
                  >
                    <CardContent className="p-6 text-center">
                      <Icon className="w-8 h-8 mx-auto mb-3 text-primary group-hover:text-accent transition-colors duration-300" />
                      <p className="font-medium text-card-foreground">{skill.name}</p>
                    </CardContent>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* قسم المشاريع */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-foreground mb-12">Featured Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className={`transition-all duration-500 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <Card
                  className={`group h-full hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 transform hover:-translate-y-2 cursor-pointer bg-card/80 backdrop-blur-sm border-2 border-primary/30 hover:border-primary/60 rounded-3xl ${
                    clickedCards.has(index) ? "animate-pulse" : ""
                  }`}
                  onClick={() => handleCardClick(index, project.url)}
                >
                  <CardContent className="p-6 h-full flex flex-col relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl"></div>
                    <div className="flex items-center justify-between mb-4 relative z-10">
                      <h3 className="text-xl font-semibold text-card-foreground group-hover:text-primary transition-colors duration-300">
                        {project.title}
                      </h3>
                      <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors duration-300" />
                    </div>
                    <p className="text-muted-foreground mb-6 flex-grow relative z-10">
                      {project.description}
                    </p>
                    <Button
                      className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-300 bg-transparent border-border/50 hover:shadow-lg hover:shadow-primary/20 relative z-10 rounded-full border"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCardClick(index, project.url);
                      }}
                    >
                      View Project
                    </Button>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* قسم التواصل */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-foreground mb-8">Let's Work Together</h2>
          <p className="text-xl text-muted-foreground mb-12">
            I'm always interested in new opportunities and exciting projects.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              className="bg-primary flex hover:bg-primary/80 text-primary-foreground transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-primary/25"
              onClick={() => window.open("mailto:asmaadobal2004@gmail.com")}
            >
              <Mail className="w-5 h-5 mr-2" />
              Get In Touch
            </Button>
            <div className="flex gap-4">
              <Button
                className="border-border/50 hover:bg-accent hover:text-accent-foreground transition-all duration-300 bg-transparent hover:border-accent hover:shadow-lg hover:shadow-accent/20 border"
                onClick={() => window.open("https://linkedin.com/in/username", "_blank")}
              >
                <Linkedin className="w-5 h-5" />
              </Button>
              <Button
                className="border-border/50 hover:bg-accent hover:text-accent-foreground transition-all duration-300 bg-transparent hover:border-accent hover:shadow-lg hover:shadow-accent/20 border"
                onClick={() => window.open("https://github.com/asmaa-ahmed146", "_blank")}
              >
                <Github className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* قسم الختام */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-border/50">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-muted-foreground">© 2024 Asmaa Ahmed Hamed. Built with React.js and Tailwind CSS.</p>
        </div>
      </footer>
    </div>
  );
}