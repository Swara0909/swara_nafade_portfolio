import React from 'react';
import { GraduationCap, Award, MapPin, Calendar } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-800 mb-4">
            About <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Me</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get to know more about my journey, education, and passion for creating impactful digital solutions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Column - My Journey */}
          <div className="space-y-8">
            <h3 className="text-3xl font-bold text-gray-800">My Journey</h3>
            <div className="space-y-6 text-gray-600 leading-relaxed">
              <p>
                Passionate Computer Science & Engineering student with expertise in AI, full-stack development, and UI/UX design. 
                Skilled in Python, Java, React.js, and modern design tools like Figma. I combine technical proficiency with 
                creative problem-solving to build intelligent, user-centered solutions.
              </p>
              <p>
                With hands-on experience in machine learning, database management, and responsive web development, I excel at 
                bridging the gap between complex technology and intuitive user experiences. My diverse skill set spans from 
                backend development with Flask and Node.js to frontend design with React and CSS, making me adaptable to 
                various roles in the tech industry.
              </p>
              <p>
                Currently pursuing B.Tech in Computer Science & Engineering with AI specialization at Parul University (CGPA: 8.15/10). 
                I've successfully built innovative projects, and earned multiple certifications from Google and Infosys, 
                demonstrating my commitment to continuous learning and professional excellence.
              </p>
            </div>
          </div>

          {/* Right Column - Education and Certifications */}
          <div className="space-y-8">
            {/* Education Card */}
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 border border-purple-200 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="bg-purple-600 p-3 rounded-lg">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-bold text-gray-800 mb-2">
                    B.Tech in Computer Science and Engineering
                  </h4>
                  <p className="text-purple-600 font-semibold mb-2">
                    Specialization: Artificial Intelligence
                  </p>
                  <p className="text-gray-600 mb-2">Parul University • 2022-2026</p>
                  <p className="text-gray-600 mb-4">CGPA: 8.15/10</p>
                  <span className="bg-purple-600 text-white px-4 py-1 rounded-full text-sm">
                    Final Year Student
                  </span>
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h4 className="text-2xl font-bold text-gray-800 mb-6">Certifications</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Google UX Design",
                  "Database and SQL",
                  "Basics of Python",
                  "Computer Networks and Internet Protocol"
                ].map((cert, index) => (
                  <div key={index} className="bg-gradient-to-br from-purple-50 to-blue-50 border border-purple-200 rounded-lg p-4 flex items-center gap-3">
                    <div className="bg-purple-600 p-2 rounded">
                      <Award className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-700 font-medium">{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Info */}
        <div className="mt-16 flex flex-col sm:flex-row justify-between items-center gap-4 text-gray-600">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            <span>Vadodara, Gujarat, India</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            <span>Available for opportunities</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
