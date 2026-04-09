import { Github, Linkedin, Mail } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-himalayan-blue to-evergreen text-white pt-16">
      <div className="container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 flex justify-center">
            <img
              src="/WhatsApp_Image_2025-03-13_at_09.50.34_a5b91cc5.jpg"
              alt="Ranjit Damase"
              className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-sunset-gold shadow-lg object-cover"
            />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-2 animate-fade-in">
            Ranjit Damase
          </h1>
          <p className="text-2xl md:text-3xl font-semibold mb-6 text-sunset-gold">
            Machine Learning Engineer
          </p>
          <p className="text-xl md:text-2xl mb-8 text-gray-200">
            Transforming data into intelligent solutions with Python, NumPy, Pandas & ML
          </p>
          <div className="flex justify-center space-x-4 mb-10">
            <a
              href="#contact"
              className="bg-nepal-crimson hover:bg-sunset-gold text-white font-semibold px-8 py-3 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              Get In Touch
            </a>
            <a
              href="#projects"
              className="bg-evergreen hover:bg-sunset-gold text-white font-semibold px-8 py-3 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              View Projects
            </a>
          </div>
             <div className="flex justify-center space-x-6">
           <a href="https://github.com/pdlranjit" target="_blank" rel="noopener noreferrer" className="hover:text-sunset-gold transition-colors duration-300">
            <Github size={32} />
           </a>
           <a href="https://linkedin.com/in/ranjitdamase" target="_blank" rel="noopener noreferrer" className="hover:text-sunset-gold transition-colors duration-300">
              <Linkedin size={32} />
             </a>
             <a href="mailto:ranjitdamase@gmail.com" className="hover:text-sunset-gold transition-colors duration-300">
              <Mail size={32} />
            </a>
              </div>
        </div>
      </div>
    </section>
  );
}
