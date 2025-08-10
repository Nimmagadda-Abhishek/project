import React from 'react';
import { Users, Award, Coffee, Heart, Target, Lightbulb, Rocket, Star } from 'lucide-react';

const AboutPage = () => {
  const teamMembers = [
    {
      name: "Sathish Chandra Peyyala",
      role: "CEO",
      description: "Visionary leader with 12+ years in full-stack development and digital transformation.",
      gradient: "from-purple-400 to-pink-400"
    },
    {
      name: "Devaraya Lalitha",
      role: "HR & project manager",
      description: "Machine learning expert specializing in AI solutions and data analytics platforms.",
      gradient: "from-blue-400 to-cyan-400"
    },
    {
      name: "Nimmagadda Abhishek",
      role: "Developer",
      description: "Expert in React, Node.js, Python, and cloud architecture with 8+ years experience.",
      gradient: "from-green-400 to-teal-400"
    },
    {
      name: "Prudhvi Raj",
      role: "General Manager",
      description: "Strategic marketing professional driving SEO, social media, and growth campaigns.",
      gradient: "from-orange-400 to-red-400"
    },
    {
      name: "Siddhu",
      role: "Managing Director",
      description: "React Native and Flutter specialist creating innovative mobile solutions.",
      gradient: "from-indigo-400 to-purple-400"
    }
  ];

  const values = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Excellence in Technology",
      description: "We deliver cutting-edge solutions using the latest technologies and best practices."
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Client Success First",
      description: "Your digital transformation success is our primary mission and driving force."
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Innovation & Learning",
      description: "We foster continuous innovation and provide growth opportunities through our internship programs."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Global Perspective",
      description: "We bring Asian expertise to the global digital marketplace with worldwide solutions."
    }
  ];

  const stats = [
    { number: "200+", label: "Projects Delivered" },
    { number: "100+", label: "Global Clients" },
    { number: "50+", label: "Interns Trained" },
    { number: "24/7", label: "Support Available" }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
              About Us
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
              We're a dynamic technology company specializing in full-stack development, AI/ML solutions, 
              digital marketing, and professional training programs that empower the next generation of tech leaders.
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white/60 backdrop-blur-lg rounded-2xl p-6 shadow-lg">
                <div className="text-3xl font-bold text-purple-600 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 text-gray-800">
                Our Story
              </h2>
              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p>
                  Founded in 2020, Asian Digital World began with a vision to bridge the gap between 
                  cutting-edge technology and practical business solutions. Starting as a team of skilled 
                  developers and AI enthusiasts, we've evolved into a comprehensive digital transformation partner.
                </p>
                <p>
                  Our expertise spans full-stack development, machine learning, data analytics, and digital 
                  marketing. We've successfully delivered projects across diverse industries, from startups 
                  to enterprise clients, always focusing on innovation and measurable results.
                </p>
                <p>
                  What sets us apart is our commitment to education and growth. Through our internship programs, 
                  we've trained over 50 professionals in web development, app development, ML, Python, and 
                  digital marketing, contributing to the global tech talent pool.
                </p>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-3xl p-8 shadow-lg">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-2xl p-4 shadow-md flex items-center justify-center">
                    <Coffee className="w-8 h-8 text-purple-500" />
                  </div>
                  <div className="bg-white rounded-2xl p-4 shadow-md flex items-center justify-center">
                    <Rocket className="w-8 h-8 text-blue-500" />
                  </div>
                  <div className="bg-white rounded-2xl p-4 shadow-md flex items-center justify-center">
                    <Award className="w-8 h-8 text-green-500" />
                  </div>
                  <div className="bg-white rounded-2xl p-4 shadow-md flex items-center justify-center">
                    <Star className="w-8 h-8 text-orange-500" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-purple-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold mb-6 text-gray-800">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These core principles guide everything we do and shape how we work with our clients.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div 
                key={index}
                className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-400 rounded-xl flex items-center justify-center text-white mb-4 mx-auto group-hover:scale-110 transition-transform duration-300">
                  {value.icon}
                </div>
                
                <h3 className="text-xl font-bold mb-3 text-gray-800">
                  {value.title}
                </h3>
                
                <p className="text-gray-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold mb-6 text-gray-800">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The creative minds behind every project. We're a diverse team united by our 
              passion for creating exceptional digital experiences.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div 
                key={index}
                className="group text-center"
              >
                <div className={`w-32 h-32 bg-gradient-to-r ${member.gradient} rounded-full mx-auto mb-6 flex items-center justify-center text-white text-2xl font-bold group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                
                <h3 className="text-xl font-bold mb-2 text-gray-800">
                  {member.name}
                </h3>
                
                <div className="text-purple-600 font-semibold mb-3">
                  {member.role}
                </div>
                
                <p className="text-gray-600 text-sm leading-relaxed">
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-24 bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-8">
            Our Mission
          </h2>
          <p className="text-2xl text-purple-100 mb-8 max-w-4xl mx-auto leading-relaxed">
            "To transform businesses through innovative technology solutions while nurturing the next 
            generation of tech talent through our comprehensive development and internship programs."
          </p>
          <button className="px-8 py-4 bg-white text-purple-600 font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 hover:scale-105">
            Work With Us
          </button>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;