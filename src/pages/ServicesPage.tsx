import React from 'react';
import { Code, Palette, Search, TrendingUp, Share2, Smartphone, Monitor, ShoppingCart, Zap, Users, Target, BarChart3, Brain, Database, GraduationCap, BookOpen, Award } from 'lucide-react';

const ServicesPage = () => {
  const mainServices = [
    {
      icon: <Code className="w-12 h-12" />,
      title: "Full Stack Web Development",
      description: "Complete web solutions with modern frameworks and cutting-edge technologies.",
      features: ["React & Next.js", "Node.js Backend", "Database Design", "API Development", "Cloud Deployment"],
      gradient: "from-blue-400 to-cyan-400",
      bgGradient: "from-blue-50 to-cyan-50"
    },
    {
      icon: <Smartphone className="w-12 h-12" />,
      title: "Mobile App Development",
      description: "Cross-platform mobile applications for iOS and Android with native performance.",
      features: ["React Native", "Flutter", "Native Development", "Push Notifications", "App Store Publishing"],
      gradient: "from-purple-400 to-pink-400",
      bgGradient: "from-purple-50 to-pink-50"
    },
    {
      icon: <Code className="w-12 h-12" />,
      title: "Python Development",
      description: "Powerful Python applications for web development, automation, and data processing.",
      features: ["Django & Flask", "FastAPI", "Automation Scripts", "Web Scraping", "Backend Systems"],
      gradient: "from-green-400 to-teal-400",
      bgGradient: "from-green-50 to-teal-50"
    },
    {
      icon: <Brain className="w-12 h-12" />,
      title: "Machine Learning",
      description: "AI-powered solutions that transform data into intelligent business insights.",
      features: ["ML Model Development", "Data Analysis", "Predictive Analytics", "Computer Vision", "NLP Solutions"],
      gradient: "from-orange-400 to-red-400",
      bgGradient: "from-orange-50 to-red-50"
    },
    {
      icon: <Database className="w-12 h-12" />,
      title: "Data Analytics",
      description: "Turn your data into actionable insights with advanced analytics and visualization.",
      features: ["Data Visualization", "Business Intelligence", "Statistical Analysis", "Dashboard Creation", "Data Mining"],
      gradient: "from-indigo-400 to-purple-400",
      bgGradient: "from-indigo-50 to-purple-50"
    },
    {
      icon: <Monitor className="w-12 h-12" />,
      title: "E-commerce Development",
      description: "Complete online store solutions that drive sales and enhance customer experience.",
      features: ["Shopify Development", "Custom E-commerce", "Payment Integration", "Inventory Management", "Multi-platform Support"],
      gradient: "from-rose-400 to-pink-400",
      bgGradient: "from-rose-50 to-pink-50"
    }
  ];


  const marketingServices = [
    {
      icon: <Search className="w-8 h-8" />,
      title: "SEO Optimization",
      description: "Comprehensive SEO strategies that boost your search rankings and organic traffic.",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Digital Marketing",
      description: "Full-service digital marketing including social media, PPC, and content marketing.",
      gradient: "from-blue-500 to-indigo-500"
    },
    {
      icon: <Share2 className="w-8 h-8" />,
      title: "Social Media Management",
      description: "Strategic social media campaigns that build brand awareness and engagement.",
      gradient: "from-pink-500 to-rose-500"
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Analytics & Reporting",
      description: "Detailed analytics and reporting to track performance and ROI across all channels.",
      gradient: "from-purple-500 to-violet-500"
    }
  ];

  const internshipPrograms = [
    {
      icon: <GraduationCap className="w-8 h-8" />,
      title: "Web Development Internship",
      description: "Learn full-stack development with React, Node.js, and modern web technologies.",
      duration: "3-6 months",
      level: "Beginner to Intermediate",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "App Development Internship",
      description: "Master mobile app development with React Native and Flutter frameworks.",
      duration: "3-6 months",
      level: "Intermediate",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Machine Learning Internship",
      description: "Dive into AI/ML with Python, TensorFlow, and real-world data science projects.",
      duration: "4-6 months",
      level: "Intermediate to Advanced",
      gradient: "from-orange-500 to-red-500"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Digital Marketing Internship",
      description: "Learn SEO, social media marketing, PPC campaigns, and analytics tools.",
      duration: "2-4 months",
      level: "Beginner to Intermediate",
      gradient: "from-green-500 to-teal-500"
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: "Python Development Internship",
      description: "Build expertise in Python for web development, automation, and data analysis.",
      duration: "3-5 months",
      level: "Beginner to Advanced",
      gradient: "from-indigo-500 to-purple-500"
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Data Analytics Internship",
      description: "Master data analysis, visualization, and business intelligence tools.",
      duration: "3-5 months",
      level: "Intermediate",
      gradient: "from-rose-500 to-pink-500"
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
            Our Services
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-12 max-w-4xl mx-auto leading-relaxed">
            Full-stack development, AI/ML solutions, digital marketing, and comprehensive internship programs 
            to accelerate your digital transformation and career growth.
          </p>
        </div>
      </section>

      {/* Main Development Services */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold mb-6 text-gray-800">
              Development & Technology Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive technology solutions from web development to AI/ML and data analytics.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mainServices.map((service, index) => (
              <div 
                key={index}
                className={`group bg-gradient-to-br ${service.bgGradient} rounded-3xl p-8 hover:shadow-2xl transform hover:-translate-y-4 transition-all duration-500 border border-white/50`}
              >
                <div className={`w-20 h-20 bg-gradient-to-r ${service.gradient} rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  {service.icon}
                </div>
                
                <h3 className="text-2xl font-bold mb-4 text-gray-800">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-700">
                      <div className={`w-2 h-2 bg-gradient-to-r ${service.gradient} rounded-full mr-3 flex-shrink-0`}></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Marketing Services */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-purple-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold mb-6 text-gray-800">
              Digital Marketing & SEO
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Strategic digital marketing services to boost your online presence and drive growth.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {marketingServices.map((service, index) => (
              <div 
                key={index}
                className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${service.gradient} rounded-xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {service.icon}
                </div>
                
                <h3 className="text-xl font-bold mb-3 text-gray-800">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internship Programs */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold mb-6 text-gray-800">
              Professional Internship Programs
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hands-on internship programs designed to accelerate your career in technology and digital marketing.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {internshipPrograms.map((program, index) => (
              <div 
                key={index}
                className="group bg-gradient-to-br from-white to-gray-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-gray-100"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${program.gradient} rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {program.icon}
                </div>
                
                <h3 className="text-xl font-bold mb-3 text-gray-800">
                  {program.title}
                </h3>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {program.description}
                </p>
                
                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center">
                    <BookOpen className="w-4 h-4 text-purple-500 mr-1" />
                    <span className="text-gray-600">{program.duration}</span>
                  </div>
                  <div className="flex items-center">
                    <Award className="w-4 h-4 text-green-500 mr-1" />
                    <span className="text-gray-600">{program.level}</span>
                  </div>
                </div>
                
                <button className={`w-full mt-6 px-4 py-2 bg-gradient-to-r ${program.gradient} text-white font-semibold rounded-lg hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300`}>
                  Apply Now
                </button>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-16">
            <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-3xl p-8 max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold mb-4 text-gray-800">
                Why Choose Our Internship Programs?
              </h3>
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <Users className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                  <h4 className="font-semibold text-gray-800 mb-2">Expert Mentorship</h4>
                  <p className="text-gray-600 text-sm">Learn from industry professionals with real-world experience</p>
                </div>
                <div>
                  <Target className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                  <h4 className="font-semibold text-gray-800 mb-2">Real Projects</h4>
                  <p className="text-gray-600 text-sm">Work on actual client projects and build your portfolio</p>
                </div>
                <div>
                  <Award className="w-8 h-8 text-green-500 mx-auto mb-2" />
                  <h4 className="font-semibold text-gray-800 mb-2">Certification</h4>
                  <p className="text-gray-600 text-sm">Receive industry-recognized certificates upon completion</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Transform Your Digital Presence?
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-3xl mx-auto">
            Whether you need development services, marketing solutions, or want to join our internship programs, 
            we're here to help you succeed in the digital world.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-purple-600 font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 hover:scale-105">
              Start Your Project
            </button>
            <button className="px-8 py-4 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-purple-600 transition-all duration-300">
              Apply for Internship
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
