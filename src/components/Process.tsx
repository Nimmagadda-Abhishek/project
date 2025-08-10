import React from 'react';
import { Lightbulb, Palette, Rocket, Settings } from 'lucide-react';

const Process = () => {
  const steps = [
    {
      icon: <Lightbulb className="w-12 h-12" />,
      title: "Ideation",
      description: "We dive deep into your vision, understanding your goals and crafting the perfect strategy",
      color: "from-yellow-400 to-orange-400",
      bgColor: "bg-gradient-to-br from-yellow-50 to-orange-50"
    },
    {
      icon: <Palette className="w-12 h-12" />,
      title: "Design",
      description: "Beautiful, user-centered designs that capture your brand and delight your audience",
      color: "from-purple-400 to-pink-400",
      bgColor: "bg-gradient-to-br from-purple-50 to-pink-50"
    },
    {
      icon: <Rocket className="w-12 h-12" />,
      title: "Launch",
      description: "Seamless deployment with rigorous testing to ensure everything works perfectly",
      color: "from-blue-400 to-cyan-400",
      bgColor: "bg-gradient-to-br from-blue-50 to-cyan-50"
    },
    {
      icon: <Settings className="w-12 h-12" />,
      title: "Maintain",
      description: "Ongoing support, updates, and optimization to keep your project running smoothly",
      color: "from-green-400 to-teal-400",
      bgColor: "bg-gradient-to-br from-green-50 to-teal-50"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Our Creative Process
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Every great project starts with a great process. Here's how we bring your vision to life.
          </p>
        </div>
        
        <div className="relative">
          {/* Connection Lines */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-yellow-400 via-purple-400 via-blue-400 to-green-400 opacity-30 transform -translate-y-1/2"></div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative group">
                <div className={`${step.bgColor} rounded-3xl p-8 shadow-lg hover:shadow-2xl transform hover:-translate-y-4 transition-all duration-500 text-center relative z-10`}>
                  <div className={`w-20 h-20 bg-gradient-to-r ${step.color} rounded-2xl flex items-center justify-center text-white mb-6 mx-auto group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    {step.icon}
                  </div>
                  
                  <div className="text-sm font-bold text-gray-400 mb-2">STEP {index + 1}</div>
                  
                  <h3 className="text-2xl font-bold mb-4 text-gray-800">
                    {step.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
                
                {/* Arrow for larger screens */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 z-20">
                    <div className="w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center">
                      <div className="w-0 h-0 border-l-4 border-r-0 border-t-2 border-b-2 border-l-gray-400 border-t-transparent border-b-transparent"></div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;