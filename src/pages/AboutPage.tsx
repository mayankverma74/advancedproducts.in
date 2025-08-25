import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Target, Users, Award } from 'lucide-react';

const AboutPage: React.FC = () => {
  const values = [
    {
      icon: Zap,
      title: "Innovation First",
      description: "We stay ahead of tech trends to bring you insights on the latest innovations."
    },
    {
      icon: Target,
      title: "Precision Reviews",
      description: "Our in-depth analysis helps you make informed decisions with confidence."
    },
    {
      icon: Users,
      title: "Community Focused",
      description: "Built for tech enthusiasts who demand quality and authenticity."
    },
    {
      icon: Award,
      title: "Excellence Standard",
      description: "We maintain the highest standards in product testing and evaluation."
    }
  ];

  const stats = [
    { number: "500+", label: "Products Reviewed" },
    { number: "50K+", label: "Monthly Readers" },
    { number: "95%", label: "Accuracy Rate" },
    { number: "3+", label: "Years Experience" }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="pt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      {/* Hero Section */}
      <motion.section
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-20"
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          <span className="bg-gradient-to-r from-silver to-white bg-clip-text text-transparent">
            About
          </span>
          <br />
          <span className="text-silver">Advanced Products</span>
        </h1>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
          We are passionate about advanced digital innovation and cutting-edge technology. 
          Our mission is to provide comprehensive, unbiased reviews and insights that help 
          tech enthusiasts make informed decisions in the rapidly evolving digital landscape.
        </p>
      </motion.section>

      {/* Vision Statement */}
      <motion.section
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mb-20"
      >
        <div className="bg-gradient-to-r from-silver/10 to-gray-800/30 rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold text-silver mb-6">Our Vision</h2>
          <p className="text-lg text-gray-300 max-w-4xl mx-auto leading-relaxed">
            "To be the definitive source for advanced technology insights, empowering individuals 
            and businesses to navigate the digital future with confidence. We envision a world where 
            technology decisions are made with complete clarity and understanding."
          </p>
        </div>
      </motion.section>

      {/* Values */}
      <motion.section
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mb-20"
      >
        <h2 className="text-3xl font-bold text-silver text-center mb-12">Our Core Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="text-center group"
            >
              <div className="bg-gray-900/50 rounded-xl p-6 border border-gray-800 hover:border-silver/30 transition-all duration-300 hover:shadow-lg hover:shadow-silver/10">
                <div className="w-16 h-16 bg-gradient-to-br from-silver/20 to-gray-700/50 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <value.icon size={32} className="text-silver" />
                </div>
                <h3 className="text-xl font-bold text-silver mb-3">{value.title}</h3>
                <p className="text-gray-400">{value.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Stats */}
      <motion.section
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="mb-20"
      >
        <div className="bg-black/50 rounded-2xl p-8 md:p-12">
          <h2 className="text-3xl font-bold text-silver text-center mb-12">Our Impact</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-silver mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-400 text-sm md:text-base">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* What We Do */}
      <motion.section
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="mb-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-silver mb-6">What We Do</h2>
            <div className="space-y-4 text-gray-300">
              <p>
                <strong className="text-silver">Comprehensive Reviews:</strong> We conduct thorough 
                testing and analysis of the latest smartphones, laptops, tablets, and smart devices.
              </p>
              <p>
                <strong className="text-silver">Buying Guides:</strong> Our detailed guides help you 
                navigate complex purchasing decisions with expert recommendations.
              </p>
              <p>
                <strong className="text-silver">Technology Insights:</strong> We provide deep dives 
                into emerging technologies and their real-world applications.
              </p>
              <p>
                <strong className="text-silver">Comparative Analysis:</strong> Side-by-side comparisons 
                help you understand the differences between competing products.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-silver/20 to-transparent rounded-2xl p-8 flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 bg-silver/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap size={48} className="text-silver" />
                </div>
                <p className="text-gray-300 text-lg font-medium">
                  Powered by Innovation
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="text-center mb-20"
      >
        <div className="bg-gradient-to-r from-silver/10 to-gray-800/50 rounded-2xl p-8 md:p-12">
          <h2 className="text-3xl font-bold text-silver mb-4">Join Our Community</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Connect with fellow tech enthusiasts and stay updated with the latest reviews, 
            insights, and buying guides from Advanced Products.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/blogs"
              className="px-8 py-3 bg-silver text-black font-semibold rounded-lg hover:bg-white transition-colors"
            >
              Explore Reviews
            </a>
            <a
              href="/contact"
              className="px-8 py-3 border border-silver text-silver font-semibold rounded-lg hover:bg-silver hover:text-black transition-colors"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
};

export default AboutPage;