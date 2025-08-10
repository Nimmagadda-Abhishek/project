import React from 'react';
import { Monitor, ShoppingCart, Code2 } from 'lucide-react';

const Platforms = () => {
  const platforms = [
    {
      icon: <Monitor className="w-16 h-16" />,
      name: "WordPress",
      description: "Flexible, scalable websites with powerful content management",
      features: ["Custom Themes", "Plugin Development", "E-commerce Ready", "SEO Optimized"],
      gradient: "from-blue-500 to-purple-600",
      bgGradient: "from-blue-50 to-purple-50"
    },
    {
      icon: <ShoppingCart className="w-16 h-16" />,
      name: "Shopify",
      description: "Complete e-commerce solutions that drive sales and growth",
      features: ["Custom Stores", "App Integration", "Payment Processing", "Mobile Optimized"],
      gradient: "from-green-500 to-teal-600",
      bgGradient: "from-green-50 to-teal-50"
    },
    {
      icon: <Code2 className="w-16 h-16" />,
      name: "Custom Stack",
      description: "Bespoke applications built with cutting-edge technologies",
      features: ["React/Next.js", "Node.js Backend", "Database Design", "API Development"],
      gradient: "from-orange-500 to-red-600",
      bgGradient: "from-orange-50 to-red-50"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Platforms We Master
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Whether you need a content-rich website, an e-commerce powerhouse, or a custom application, 
            we've got the expertise to bring your vision to life.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-12">
          {platforms.map((platform, index) => (
            <div 
              key={index}
              className={`group bg-gradient-to-br ${platform.bgGradient} rounded-3xl p-8 hover:shadow-2xl transform hover:-translate-y-4 transition-all duration-500 border border-white/50`}
            >
              <div className={`w-24 h-24 bg-gradient-to-r ${platform.gradient} rounded-3xl flex items-center justify-center text-white mb-8 mx-auto group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                {platform.icon}
              </div>
              
              <h3 className="text-3xl font-bold mb-4 text-gray-800 text-center">
                {platform.name}
              </h3>
              
              <p className="text-gray-600 text-center mb-8 leading-relaxed">
                {platform.description}
              </p>
              
              <ul className="space-y-3">
                {platform.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-gray-700">
                    <div className={`w-3 h-3 bg-gradient-to-r ${platform.gradient} rounded-full mr-3 flex-shrink-0`}></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Platforms;