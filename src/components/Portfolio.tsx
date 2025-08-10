import React from 'react';
import { ExternalLink, ArrowRight, Heart, Target, Lightbulb, Users, Shield, Award, Zap, Globe } from 'lucide-react';

const Portfolio = () => {
  const projects = [
    {
      title: "AI-Powered E-commerce Platform",
      category: "ML + Full-Stack",
      description: "Advanced e-commerce platform with AI-driven product recommendations and real-time analytics",
      gradient: "from-green-400 to-teal-500",
      bgGradient: "from-green-50 to-teal-50",
      tech: ["React", "Node.js", "Python", "TensorFlow"]
    },
    {
      title: "FinTech Mobile Application",
      category: "Mobile + AI",
      description: "React Native fintech app with machine learning fraud detection and data analytics",
      gradient: "from-blue-400 to-purple-500",
      bgGradient: "from-blue-50 to-purple-50",
      tech: ["React Native", "Python", "ML", "AWS"]
    },
    {
      title: "Healthcare Data Analytics Platform",
      category: "Data Analytics",
      description: "Comprehensive healthcare dashboard with predictive analytics and patient insights",
      gradient: "from-purple-400 to-pink-500",
      bgGradient: "from-purple-50 to-pink-50",
      tech: ["Python", "Django", "Pandas", "D3.js"]
    },
    {
      title: "Digital Marketing Automation Suite",
      category: "Marketing Tech",
      description: "Full-stack platform for SEO tracking, social media management, and campaign analytics",
      gradient: "from-orange-400 to-red-500",
      bgGradient: "from-orange-50 to-red-50",
      tech: ["React", "Node.js", "MongoDB", "APIs"]
    },
    {
      title: "EdTech Learning Management System",
      category: "Full-Stack",
      description: "Complete LMS with video streaming, progress tracking, and interactive assessments",
      gradient: "from-indigo-400 to-blue-500",
      bgGradient: "from-indigo-50 to-blue-50",
      tech: ["React", "Express", "PostgreSQL", "WebRTC"]
    },
    {
      title: "IoT Device Management Platform",
      category: "Python + IoT",
      description: "Python-based platform for managing IoT devices with real-time monitoring and analytics",
      gradient: "from-cyan-400 to-teal-500",
      bgGradient: "from-cyan-50 to-teal-50",
      tech: ["Python", "FastAPI", "MQTT", "InfluxDB"]
    }
  ];

  const companyValues = [
    {
      icon: <Target className="w-6 h-6" />,
      title: "Results-Driven Excellence",
      description: "We deliver measurable outcomes that drive real business growth and success."
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: "Innovation & Technology Leadership",
      description: "Staying ahead with cutting-edge technologies and innovative solutions."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Talent Development",
      description: "Nurturing the next generation of tech professionals through our internship programs."
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Global Impact",
      description: "Bringing Asian expertise and perspective to solve worldwide digital challenges."
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Quality & Reliability",
      description: "Ensuring robust, secure, and scalable solutions for every project."
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Client Partnership",
      description: "Building long-term relationships based on trust, transparency, and mutual success."
    }
  ];

  return (
    <div>
      {/* Portfolio Projects Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-purple-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Our Portfolio & Expertise
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Showcasing our comprehensive technology solutions across full-stack development, 
              AI/ML, data analytics, and digital marketing platforms.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div 
                key={index}
                className={`group bg-gradient-to-br ${project.bgGradient} rounded-3xl p-8 hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 border border-white/50 cursor-pointer`}
              >
                <div className="flex items-start justify-between mb-6">
                  <div className={`px-4 py-2 bg-gradient-to-r ${project.gradient} text-white text-sm font-semibold rounded-full`}>
                    {project.category}
                  </div>
                  <ExternalLink className="w-6 h-6 text-gray-400 group-hover:text-gray-600 transition-colors duration-300" />
                </div>
                
                <h3 className="text-xl font-bold mb-4 text-gray-800 group-hover:text-gray-900 transition-colors duration-300">
                  {project.title}
                </h3>
                
                <p className="text-gray-600 mb-4 leading-relaxed text-sm">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, techIndex) => (
                    <span 
                      key={techIndex}
                      className="px-2 py-1 bg-white/60 text-gray-700 text-xs rounded-lg"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center text-gray-500 group-hover:text-gray-700 transition-colors duration-300">
                  <span className="font-semibold mr-2">View Details</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-16">
            <button className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 hover:scale-105">
              View All Projects
            </button>
          </div>
        </div>
      </section>

      {/* Company Values Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold mb-6 text-gray-800">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that drive our work and define our commitment to excellence 
              in technology and client success.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {companyValues.map((value, index) => (
              <div 
                key={index}
                className="group text-center p-8 rounded-3xl hover:bg-gradient-to-br hover:from-purple-50 hover:to-pink-50 transition-all duration-300 hover:shadow-lg"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-white mb-6 mx-auto group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  {value.icon}
                </div>
                
                <h3 className="text-xl font-bold mb-4 text-gray-800">
                  {value.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-16">
            <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-3xl p-8 max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold mb-4 text-gray-800">
                Ready to Transform Your Digital Presence?
              </h3>
              <p className="text-gray-600 mb-6">
                From innovative web solutions to AI-powered applications and comprehensive digital marketing, 
                we're here to drive your success in the digital world.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
                  Start Your Project
                </button>
                <button className="px-6 py-3 border-2 border-purple-400 text-purple-600 font-semibold rounded-full hover:bg-purple-50 transition-all duration-300">
                  Join Our Team
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;