import React from 'react';
import { Mail, Linkedin, Github, ChevronDown } from 'lucide-react';

const Hero = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center">
      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 p-6 z-10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Swara Nafade
          </div>
          <div className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-700 hover:text-purple-600 transition-colors">Home</a>
            <a href="#about" className="text-gray-700 hover:text-purple-600 transition-colors">About</a>
            <a href="#skills" className="text-gray-700 hover:text-purple-600 transition-colors">Skills</a>
            <a href="#projects" className="text-gray-700 hover:text-purple-600 transition-colors">Projects</a>
            <a href="#experience" className="text-gray-700 hover:text-purple-600 transition-colors">Experience</a>
            <a href="#contact" className="text-gray-700 hover:text-purple-600 transition-colors">Contact</a>
          </div>
          <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all">
            Let's Connect
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Side - Text Content */}
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-6xl font-bold text-gray-800">
              Hi, I'm <span className="text-blue-600">Swara</span> <span className="text-purple-600">Nafade</span>
            </h1>
            <p className="text-2xl text-gray-600">
              UI/UX Designer | Aspiring AI Engineer
            </p>
            <p className="text-lg text-gray-500 max-w-lg">
              Passionate about creating intuitive user experiences and building intelligent solutions that make a difference
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-full hover:shadow-lg transition-all">
              View My Work
            </button>
            <button className="border-2 border-purple-600 text-purple-600 px-8 py-3 rounded-full hover:bg-purple-600 hover:text-white transition-all flex items-center gap-2">
              <Mail className="w-5 h-5" />
              Get In Touch
            </button>
          </div>

          {/* Social Links */}
          <div className="flex space-x-4">
            <a 
              href="https://www.linkedin.com/in/swara-nafade-7734b8238/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all cursor-pointer hover:bg-blue-50"
            >
              <Linkedin className="w-6 h-6 text-gray-700 hover:text-blue-600" />
            </a>
            <a 
              href="https://github.com/Swara0909" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all cursor-pointer hover:bg-gray-50"
            >
              <Github className="w-6 h-6 text-gray-700 hover:text-black" />
            </a>
            <a 
              href="mailto:swaranafade16@gmail.com"
              className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all cursor-pointer hover:bg-purple-50"
            >
              <Mail className="w-6 h-6 text-gray-700 hover:text-purple-600" />
            </a>
          </div>
        </div>

        {/* Right Side - Profile Image */}
        <div className="flex justify-center lg:justify-end">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full blur-xl opacity-30 scale-110"></div>
            <div className="relative w-80 h-80 rounded-full overflow-hidden shadow-2xl border-4 border-white bg-gradient-to-br from-blue-50 to-purple-50">
              <img
                src="/images/swara portfolio image.jpg"
                alt="Swara Nafade"
                className="w-full h-full object-cover object-center scale-105"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <ChevronDown className="w-6 h-6 text-gray-400 animate-bounce" />
      </div>
    </section>
  );
};

export default Hero;
