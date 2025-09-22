import React, { useState } from 'react';
import { Code, ExternalLink, Github, Filter } from 'lucide-react';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const projects = [
    {
      id: 1,
      title: "Glassmorphism Card Design",
      description: "Modern glassmorphism card component with smooth animations and contemporary design aesthetics. Crafted a stunning glassmorphism card component showcasing modern design trends with transparency effects, backdrop filters, and smooth hover animations.",
      image: "/images/glass morphism card.png",
      technologies: ["CSS", "HTML", "Design", "Animation"],
      category: "UI/UX Design",
      demoLink: "https://glassmorphism-card-demo.com",
      githubLink: "https://github.com/Swara0909/glassmorphism-card",
      highlights: [
        "Modern glassmorphism design trends",
        "Transparency effects and backdrop filters",
        "Smooth hover animations",
        "Contemporary design aesthetics"
      ]
    },
    {
      id: 2,
      title: "Image Insight Generator",
      description: "An AI-powered application that generates descriptive text from images using Python, Pandas, and Google's Gemini API. Features modern glassmorphism UI design with drag-and-drop functionality and real-time image analysis.",
      image: "/images/Image insight generator.png",
      technologies: ["Python", "Pandas", "Google Gemini API", "AI/ML"],
      category: "AI/ML",
      demoLink: "https://image-insight-demo.com",
      githubLink: "https://github.com/Swara0909/image-insight-generator",
      highlights: [
        "Integration with Google Gemini API",
        "Modern glassmorphism UI design",
        "Drag-and-drop image upload",
        "Real-time image analysis"
      ]
    },
    {
      id: 3,
      title: "Keeper App",
      description: "Built a clean and minimal note-keeping application using React, HTML, and CSS. Features include adding, editing, and deleting notes with a modern, intuitive interface designed for productivity.",
      image: "/images/Keeper App.png",
      technologies: ["React", "HTML", "CSS", "JavaScript"],
      category: "Frontend Development",
      demoLink: "https://keeper-app-demo.com",
      githubLink: "https://github.com/Swara0909/keeper-app",
      highlights: [
        "Clean and minimal user interface",
        "Real-time note management",
        "Add, edit, and delete functionality",
        "Responsive design"
      ]
    },
    {
      id: 4,
      title: "Amazon-like Shopping App Prototype",
      description: "Designed a comprehensive e-commerce app prototype in Figma with user-friendly interface, wishlist functionality, interactive product browsing, and complete checkout flow. Features modern UI/UX design principles.",
      image: "/images/Amazon-like prototype.png",
      technologies: ["Figma", "UI/UX Design", "Prototyping", "Wireframing"],
      category: "UI/UX Design",
      demoLink: "https://amazon-prototype-demo.com",
      githubLink: "https://github.com/Swara0909/amazon-prototype",
      highlights: [
        "Interactive prototype with smooth transitions",
        "Complete user journey from browsing to checkout",
        "Wishlist and cart functionality",
        "Modern e-commerce UI patterns"
      ]
    },
    {
      id: 5,
      title: "Customer Support FAQ Management System",
      description: "A comprehensive web-based system for managing customer support FAQs built with MySQL, Flask, HTML5, CSS, and JavaScript. Features admin panel and user-friendly FAQ browsing with modern interface design.",
      image: "/images/S4.jpg",
      technologies: ["MySQL", "Flask", "HTML5", "CSS", "JavaScript", "REST API"],
      category: "Full Stack",
      demoLink: "https://faq-system-demo.com",
      githubLink: "https://github.com/Swara0909/faq-management-system",
      highlights: [
        "Database-driven FAQ system",
        "Admin panel for content management",
        "RESTful API design",
        "Responsive web interface"
      ]
    }
  ];

  const categories = ['All', 'UI/UX Design', 'Frontend Development', 'AI/ML', 'Full Stack'];
  
  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-800 mb-4">
            My <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            A showcase of my work spanning UI/UX design, web development, AI applications, and more.
          </p>
          
          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all flex items-center gap-2 ${
                  activeFilter === category
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 border border-gray-200 hover:border-blue-300'
                }`}
              >
                <Filter className="w-4 h-4" />
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div key={project.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group">
              {/* Project Image */}
              <div className="relative overflow-hidden h-64 bg-gradient-to-br from-purple-100 to-blue-100 flex items-center justify-center">
                <img
                  src={project.image}
                  alt={project.title}
                  className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {project.category}
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3">{project.title}</h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">{project.description}</p>
                
                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tech, index) => (
                    <span key={index} className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-medium">
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-medium">
                      +{project.technologies.length - 3} more
                    </span>
                  )}
                </div>

                {/* Key Features */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-800 mb-2">Key Features:</h4>
                  <ul className="text-xs text-gray-600 space-y-1">
                    {project.highlights.slice(0, 2).map((highlight, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <div className="w-1 h-1 bg-purple-600 rounded-full"></div>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  {project.demoLink && (
                    <button className="flex-1 bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center gap-2">
                      <ExternalLink className="w-4 h-4" />
                      Demo
                    </button>
                  )}
                  <button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors">
                    <Code className="w-4 h-4" />
                    Code
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-full hover:shadow-lg transition-all">
            View All Projects
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
