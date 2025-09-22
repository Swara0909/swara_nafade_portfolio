import React from 'react';
import { Linkedin, Github, Mail, Heart, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Personal Branding */}
          <div className="md:col-span-1">
            <h3 className="text-2xl font-bold mb-4 text-blue-200">Swara Nafade</h3>
            <p className="text-sm text-blue-100 mb-4">UI/UX Designer | Aspiring AI Engineer</p>
            <p className="text-sm text-blue-200 mb-6 leading-relaxed">
              Creating beautiful, functional, and intelligent digital experiences that make a difference.
            </p>
            <div className="flex gap-3">
              <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center hover:bg-blue-400 transition-colors cursor-pointer">
                <Linkedin className="w-5 h-5" />
              </div>
              <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors cursor-pointer">
                <Github className="w-5 h-5" />
              </div>
              <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center hover:bg-purple-400 transition-colors cursor-pointer">
                <Mail className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm text-blue-200">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#skills" className="hover:text-white transition-colors">Skills</a></li>
              <li><a href="#projects" className="hover:text-white transition-colors">Projects</a></li>
              <li><a href="#experience" className="hover:text-white transition-colors">Experience</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-blue-200">
              <li>UI/UX Design</li>
              <li>Frontend Development</li>
              <li>React Applications</li>
              <li>AI/ML Solutions</li>
              <li>Prototyping</li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Connect</h4>
            <ul className="space-y-2 text-sm text-blue-200">
              <li><a href="https://linkedin.com/in/swaranafade" className="hover:text-white transition-colors">LinkedIn</a></li>
              <li><a href="https://github.com/Swara0909" className="hover:text-white transition-colors">GitHub</a></li>
              <li><a href="mailto:swaranafade16@gmail.com" className="hover:text-white transition-colors">Email</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-blue-400 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-sm text-blue-200">
            © 2025 Swara Nafade. Made with <Heart className="w-4 h-4 text-red-500 inline" /> using React & Tailwind CSS
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-blue-200">
              <span>Available for hire</span>
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            </div>
            <button
              onClick={scrollToTop}
              className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center hover:bg-blue-400 transition-colors"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
