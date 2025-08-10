import React from 'react';
import { Code, Search, TrendingUp, Share2, Smartphone, Brain, Database, GraduationCap } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Full-Stack Development",
      description: "Complete web solutions with React, Node.js, and modern cloud technologies",
      gradient: "from-blue-400 to-cyan-400"
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Mobile App Development",
      description: "Cross-platform mobile apps using React Native and Flutter",
      gradient: "from-purple-400 to-pink-400"
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Machine Learning & AI",
      description: "Intelligent solutions with predictive analytics and automation",
      gradient: "from-green-400 to-teal-400"
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: "Python Development",
      description: "Powerful backend systems, automation, and data processing solutions",
      gradient: "from-orange-400 to-red-400"
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: "Data Analytics",
      description: "Transform your data into actionable business insights and visualizations",
      gradient: "from-indigo-400 to-purple-400"
    },
    {
      icon: <Search className="w-8 h-8" />,
      title: "Digital Marketing & SEO",
      description: "Comprehensive digital marketing strategies that drive growth",
      gradient: "from-pink-400 to-rose-400"
    },
    {
      icon: <GraduationCap className="w-8 h-8" />,
      title: "Professional Internships",
      description: "Hands-on training programs in tech development and digital marketing",
      gradient: "from-cyan-400 to-blue-400"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Business Consulting",
      description: "Strategic technology consulting for digital transformation",
      gradient: "from-yellow-400 to-orange-400"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Comprehensive Technology Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From full-stack development to AI/ML solutions and professional training programs - 
            we're your complete digital transformation partner
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-gray-100"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${service.gradient} rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {service.icon}
              </div>
              
              <h3 className="text-2xl font-bold mb-4 text-gray-800">
                {service.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
