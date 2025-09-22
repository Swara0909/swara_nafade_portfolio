import React from 'react';
import { Calendar, CheckCircle, Building, ArrowUp } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-800 mb-4">
            My <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Experience</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Professional experiences that have shaped my skills in development, AI, and problem-solving.
          </p>
        </div>

        {/* Experience Card */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-start gap-6">
              <div className="bg-purple-600 p-3 rounded-lg">
                <Building className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                  <h3 className="text-2xl font-bold text-gray-800">Python Developer Intern</h3>
                  <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium mt-2 sm:mt-0">
                    Virtual Internship
                  </span>
                </div>
                <p className="text-purple-600 font-semibold mb-2">Codsoft</p>
                <div className="flex items-center gap-2 text-gray-600 mb-4">
                  <Calendar className="w-4 h-4" />
                  <span>September 2024</span>
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Worked on various Python projects with GUI development using Tkinter. Developed Calculator, To-Do List, 
                  and Rock-Paper-Scissors Game applications focusing on user interface design and functionality.
                </p>
                
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-3">Key Achievements:</h4>
                  <ul className="space-y-2">
                    {[
                      "Built 3 complete GUI applications using Tkinter",
                      "Implemented clean code practices and error handling",
                      "Gained experience in desktop application development",
                      "Enhanced problem-solving and debugging skills"
                    ].map((achievement, index) => (
                      <li key={index} className="flex items-center gap-3 text-gray-600">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Ready for Opportunities Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-center text-white">
          <h3 className="text-4xl font-bold mb-4">Ready for New Opportunities</h3>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            I'm actively seeking opportunities to contribute to innovative projects in UI/UX design, full-stack development, and AI/ML applications.
          </p>
          
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="text-4xl font-bold">1+</div>
              <div className="text-sm opacity-90">Professional Experience</div>
            </div>
            <div>
              <div className="text-4xl font-bold">4+</div>
              <div className="text-sm opacity-90">Projects Completed</div>
            </div>
            <div>
              <div className="text-4xl font-bold">100%</div>
              <div className="text-sm opacity-90">Commitment to Quality</div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-purple-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
              Get In Touch
            </button>
            <button className="bg-purple-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-purple-700 transition-colors">
              View LinkedIn Profile
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
