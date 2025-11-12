import React, { useState } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Skills from './components/Skills';
import CallToAction from './components/CallToAction';
import { FlutterIcon, DartIcon, PythonIcon, TensorFlowIcon, OpenCvIcon, ReactIcon } from './components/icons/SkillIcons';

const App: React.FC = () => {
  const initialPortfolioData = {
    fullName: "Parnil Basnet kshetri",
    subtitle: "Flutter App Developer & AI/ML Enthusiast",
    profileImageUrl: "https://avatars.githubusercontent.com/u/104193633?v=4",
    description: "Passionate Flutter developer and AI/ML enthusiast with expertise in building cross-platform mobile applications and intelligent systems. I specialize in creating seamless user experiences while exploring cutting-edge technologies like computer vision and machine learning to solve real-world challenges.",
    services: [
      {
        title: "Mobile App Development",
        description: "Crafting beautiful, performant cross-platform mobile applications using Flutter with pixel-perfect UI and smooth animations.",
        icon: "📱"
      },
      {
        title: "AI/ML Solutions",
        description: "Developing intelligent systems using computer vision, machine learning, and deep learning to automate complex tasks.",
        icon: "🤖"
      },
      {
        title: "Web Development",
        description: "Building modern, responsive web applications with React and cutting-edge technologies for optimal user experience.",
        icon: "🌐"
      },
      {
        title: "IoT Integration",
        description: "Connecting physical devices with software solutions to create smart, interconnected systems for real-world applications.",
        icon: "⚡"
      }
    ],
    skills: [
        { name: "Flutter", icon: FlutterIcon },
        { name: "Dart", icon: DartIcon },
        { name: "Python", icon: PythonIcon },
        { name: "TensorFlow", icon: TensorFlowIcon },
        { name: "OpenCV", icon: OpenCvIcon },
        { name: "React", icon: ReactIcon },
    ],
    projects: [
      {
        title: "AI ChatGPT Flutter App",
        description: "Advanced conversational AI application with modern Material Design 3 UI, real-time messaging, and seamless API integration for natural language processing.",
        tags: ["Flutter", "Dart", "OpenAI API", "Material Design", "Real-time Chat"],
        url: "https://github.com/Pranyl1basnyat/ChatGpt-app-with-flutter",
        liveUrl: "https://github.com/Pranyl1basnyat/ChatGpt-app-with-flutter",
        featured: true
      },
      {
        title: "Smart Face Mask Detection",
        description: "Real-time computer vision system using deep learning to detect face masks with 95%+ accuracy. Supports live camera feeds, batch processing, and alert systems.",
        tags: ["Python", "OpenCV", "TensorFlow", "Computer Vision", "Deep Learning"],
        url: "https://github.com/Pranyl1basnyat/Face-mask-detection",
        featured: true
      },
      {
        title: "Health BMI Calculator",
        description: "Elegant health tracking app with personalized BMI calculations, health insights, progress tracking, and beautiful data visualizations.",
        tags: ["Flutter", "Dart", "Health Tech", "Data Visualization"],
        url: "https://github.com/Pranyl1basnyat/BMI-calculator"
      },
      {
        title: "Portfolio Website",
        description: "Modern, responsive portfolio built with React and TypeScript, featuring smooth animations, dark theme, and optimized performance.",
        tags: ["React", "TypeScript", "Tailwind CSS", "Vite"],
        url: "https://github.com/Pranyl1basnyat/portfolio",
        liveUrl: "#"
      }
    ],
    contact: {
      email: "pranylbasnyat@gmail.com",
      phone: "9705990634",
      github: "https://github.com/Pranyl1basnyat/",
      linkedin: "https://www.linkedin.com/in/pranil-basnet-kshetri/"
    }
  };

  const [portfolioData, setPortfolioData] = useState(initialPortfolioData);

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setPortfolioData(prevData => ({
        ...prevData,
        profileImageUrl: reader.result as string,
      }));
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="min-h-screen font-sans">
      <main className="container mx-auto px-6 py-12 md:px-12 md:py-20 max-w-5xl">
        <Hero 
          name={portfolioData.fullName}
          subtitle={portfolioData.subtitle}
          imageUrl={portfolioData.profileImageUrl}
          githubUrl={portfolioData.contact.github}
          linkedinUrl={portfolioData.contact.linkedin}
          onImageUpload={handleImageUpload}
        />
        <div className="space-y-20 md:space-y-32 mt-20 md:mt-32">
          <div className="animate-fade-in" style={{animationDelay: '0.2s', animationFillMode: 'both'}}>
            <About description={portfolioData.description} />
          </div>
          <div className="animate-fade-in" style={{animationDelay: '0.4s', animationFillMode: 'both'}}>
            <Skills skills={portfolioData.skills} />
          </div>
          <div className="animate-fade-in" style={{animationDelay: '0.6s', animationFillMode: 'both'}}>
            <Services services={portfolioData.services} />
          </div>
          <div className="animate-fade-in" style={{animationDelay: '0.8s', animationFillMode: 'both'}}>
            <Projects projects={portfolioData.projects} />
          </div>
          <div className="animate-fade-in" style={{animationDelay: '1.0s', animationFillMode: 'both'}}>
            <CallToAction />
          </div>
          <div className="animate-fade-in" style={{animationDelay: '1.2s', animationFillMode: 'both'}}>
            <Contact email={portfolioData.contact.email} phone={portfolioData.contact.phone} />
          </div>
        </div>
      </main>
      <Footer name={portfolioData.fullName} />
    </div>
  );
};

export default App;
