import React, { useState } from 'react';
import { Code, Wrench, Palette, Database, Brain, Users } from 'lucide-react';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('Programming Languages');

  const skillCategories = [
    {
      name: 'Programming Languages',
      icon: Code,
      skills: ['Python', 'Java', 'C', 'JavaScript', 'HTML', 'CSS'],
      count: 6
    },
    {
      name: 'Frameworks & Libraries',
      icon: Wrench,
      skills: ['React.js', 'Node.js', 'Flask', 'Express.js', 'Bootstrap'],
      count: 5
    },
    {
      name: 'Design & UI/UX',
      icon: Palette,
      skills: ['Figma', 'Adobe XD', 'Sketch', 'Canva', 'Photoshop', 'Illustrator'],
      count: 6
    },
    {
      name: 'Databases',
      icon: Database,
      skills: ['MySQL', 'MongoDB', 'PostgreSQL', 'SQLite'],
      count: 4
    },
    {
      name: 'AI/ML & Data',
      icon: Brain,
      skills: ['TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy'],
      count: 4
    },
    {
      name: 'Soft Skills',
      icon: Users,
      skills: ['Problem Solving', 'Team Collaboration', 'Communication', 'Leadership'],
      count: 4
    }
  ];

  const currentCategory = skillCategories.find(cat => cat.name === activeCategory);

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-800 mb-4">
            My <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Skills</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive toolkit spanning design, development, and emerging technologies.
          </p>
        </div>

        {/* Skills Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Skill Categories */}
            <div className="space-y-4">
              {skillCategories.map((category, index) => {
                const Icon = category.icon;
                const isActive = category.name === activeCategory;
                
                return (
                  <button
                    key={index}
                    onClick={() => setActiveCategory(category.name)}
                    className={`w-full p-4 rounded-lg flex items-center gap-4 transition-all ${
                      isActive 
                        ? 'bg-blue-600 text-white shadow-lg' 
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className={`w-6 h-6 ${isActive ? 'text-white' : 'text-purple-600'}`} />
                    <span className="font-medium">{category.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Right Column - Skills Display */}
            <div className="lg:col-span-2">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  {currentCategory?.name}
                </h3>
                <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded"></div>
              </div>

              <div className="flex flex-wrap gap-3 mb-6">
                {currentCategory?.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span>Total Skills in Category</span>
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span className="text-purple-600 font-semibold">{currentCategory?.count}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-center text-white">
          <h3 className="text-4xl font-bold mb-4">Ready to Create Amazing Things</h3>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            With expertise spanning UI/UX design, full-stack development, and AI/ML, I'm equipped to bring your ideas to life with both creativity and technical precision.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-3xl font-bold">6+</div>
              <div className="text-sm opacity-90">Languages</div>
            </div>
            <div>
              <div className="text-3xl font-bold">5+</div>
              <div className="text-sm opacity-90">Frameworks</div>
            </div>
            <div>
              <div className="text-3xl font-bold">6+</div>
              <div className="text-sm opacity-90">Design Tools</div>
            </div>
            <div>
              <div className="text-3xl font-bold">4+</div>
              <div className="text-sm opacity-90">AI/ML Tools</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
