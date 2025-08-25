import React from 'react';
import { motion } from 'framer-motion';
import { Book, ShoppingCart, Play, Download, ExternalLink } from 'lucide-react';

const ResourcesPage: React.FC = () => {
  const resources = [
    {
      title: "Ultimate Smartphone Buying Guide 2024",
      description: "Complete guide to choosing the perfect smartphone based on your needs and budget.",
      type: "Buying Guide",
      icon: ShoppingCart,
      link: "#",
      color: "from-blue-500 to-purple-600"
    },
    {
      title: "Laptop Performance Comparison Tool",
      description: "Interactive tool to compare laptop specifications and performance benchmarks.",
      type: "Comparison Tool",
      icon: Book,
      link: "#",
      color: "from-green-500 to-blue-600"
    },
    {
      title: "Smart Home Setup Tutorial Series",
      description: "Step-by-step video tutorials for setting up various smart home devices.",
      type: "Video Tutorial",
      icon: Play,
      link: "#",
      color: "from-purple-500 to-pink-600"
    },
    {
      title: "Tech Specs Database",
      description: "Downloadable database of technical specifications for popular devices.",
      type: "Resource Download",
      icon: Download,
      link: "#",
      color: "from-red-500 to-orange-600"
    }
  ];

  const categories = [
    {
      title: "Buying Guides",
      items: [
        "Best Smartphones Under $500",
        "Gaming Laptop Selection Guide",
        "Wireless Earbuds Comparison",
        "Smart TV Buying Tips",
        "Tablet vs Laptop Decision Guide"
      ]
    },
    {
      title: "Tutorials & How-To",
      items: [
        "Setting Up Your New iPhone",
        "Optimizing Android Performance",
        "Laptop Maintenance Tips",
        "Smart Home Integration",
        "Data Backup Strategies"
      ]
    },
    {
      title: "Comparison Tools",
      items: [
        "Smartphone Camera Comparison",
        "Laptop Performance Benchmarks",
        "Wireless Router Speed Tests",
        "Smartwatch Feature Matrix",
        "Gaming Console Comparison"
      ]
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="pt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      {/* Header */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-silver mb-4">
          Tech Resources Hub
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Your comprehensive collection of buying guides, tutorials, and comparison tools 
          to make informed technology decisions.
        </p>
      </motion.div>

      {/* Featured Resources */}
      <motion.section
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mb-20"
      >
        <h2 className="text-3xl font-bold text-silver mb-8">Featured Resources</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {resources.map((resource, index) => (
            <motion.div
              key={resource.title}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group"
            >
              <div className={`bg-gradient-to-br ${resource.color} p-6 rounded-xl hover:shadow-lg hover:shadow-silver/10 transition-all duration-300`}>
                <div className="flex items-start justify-between mb-4">
                  <resource.icon size={32} className="text-white" />
                  <ExternalLink size={20} className="text-white/80 group-hover:text-white transition-colors" />
                </div>
                <span className="inline-block bg-white/20 text-white text-sm px-3 py-1 rounded-full mb-3">
                  {resource.type}
                </span>
                <h3 className="text-xl font-bold text-white mb-3">
                  {resource.title}
                </h3>
                <p className="text-white/90 mb-4">
                  {resource.description}
                </p>
                <a
                  href={resource.link}
                  className="inline-flex items-center text-white font-semibold hover:underline"
                >
                  Access Resource
                  <ExternalLink size={16} className="ml-2" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Resource Categories */}
      <motion.section
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mb-20"
      >
        <h2 className="text-3xl font-bold text-silver mb-8">Browse by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-900/30 rounded-xl p-6 border border-gray-800 hover:border-silver/30 transition-all duration-300"
            >
              <h3 className="text-xl font-bold text-silver mb-4">{category.title}</h3>
              <ul className="space-y-3">
                {category.items.map((item, itemIndex) => (
                  <li key={itemIndex}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-silver transition-colors flex items-center"
                    >
                      <span className="w-2 h-2 bg-silver rounded-full mr-3 opacity-60"></span>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Newsletter Section */}
      <motion.section
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="bg-gradient-to-r from-silver/10 to-gray-800/50 rounded-2xl p-8 text-center mb-20"
      >
        <h2 className="text-3xl font-bold text-silver mb-4">
          Stay Updated with New Resources
        </h2>
        <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
          Get notified when we publish new buying guides, tutorials, and comparison tools. 
          Join our tech community for exclusive insights.
        </p>
        <div className="flex flex-col sm:flex-row max-w-md mx-auto gap-4">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-4 py-3 bg-black/50 border border-gray-700 rounded-lg text-silver placeholder-gray-400 focus:outline-none focus:border-silver/50 focus:ring-1 focus:ring-silver/50"
          />
          <button className="px-6 py-3 bg-silver text-black font-semibold rounded-lg hover:bg-white transition-colors">
            Subscribe
          </button>
        </div>
      </motion.section>
    </motion.div>
  );
};

export default ResourcesPage;