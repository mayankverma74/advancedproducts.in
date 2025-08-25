import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, Smartphone, Laptop, Tablet, Headphones, Home } from 'lucide-react';
import axios from 'axios';

interface Blog {
  _id: string;
  title: string;
  content: string;
  category: string;
  author: string;
  tags: string[];
  featured: boolean;
  trending: boolean;
  image: string;
  createdAt: string;
}

const HomePage: React.FC = () => {
  const [featuredBlogs, setFeaturedBlogs] = useState<Blog[]>([]);
  const [trendingBlogs, setTrendingBlogs] = useState<Blog[]>([]);

  useEffect(() => {
    fetchFeaturedBlogs();
    fetchTrendingBlogs();
  }, []);

  const fetchFeaturedBlogs = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/blogs?featured=true&limit=3');
      setFeaturedBlogs(response.data);
    } catch (error) {
      console.error('Error fetching featured blogs:', error);
    }
  };

  const fetchTrendingBlogs = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/blogs?trending=true&limit=4');
      setTrendingBlogs(response.data);
    } catch (error) {
      console.error('Error fetching trending blogs:', error);
    }
  };

  const categories = [
    { name: 'Mobiles', icon: Smartphone, color: 'from-blue-500 to-purple-600' },
    { name: 'Laptops', icon: Laptop, color: 'from-green-500 to-blue-600' },
    { name: 'Tablets', icon: Tablet, color: 'from-purple-500 to-pink-600' },
    { name: 'Accessories', icon: Headphones, color: 'from-red-500 to-orange-600' },
    { name: 'Smart Devices', icon: Home, color: 'from-yellow-500 to-red-600' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="pt-16"
    >
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.05%22%3E%3Ccircle cx=%2230%22 cy=%2230%22 r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-silver to-white bg-clip-text text-transparent">
                Advanced
              </span>
              <br />
              <span className="text-silver">Products</span>
            </h1>
            <motion.p
              className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Discover the future of technology with in-depth reviews, 
              buying guides, and insights into the latest digital innovations.
            </motion.p>
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Link
                to="/blogs"
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-silver to-gray-300 text-black font-semibold rounded-lg hover:from-white hover:to-silver transition-all duration-300 transform hover:scale-105 shadow-lg shadow-silver/25"
              >
                Explore Reviews
                <ChevronRight className="ml-2" size={20} />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Blogs Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-silver mb-4">Featured Reviews</h2>
          <p className="text-gray-400 text-lg">Our latest in-depth product analyses</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredBlogs.map((blog, index) => (
            <motion.div
              key={blog._id}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <Link to={`/blogs/${blog._id}`} className="block">
                <div className="bg-gray-900/50 rounded-xl overflow-hidden border border-gray-800 hover:border-silver/30 transition-all duration-300 hover:shadow-2xl hover:shadow-silver/10">
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-silver text-sm font-medium bg-silver/10 px-3 py-1 rounded-full">
                      {blog.category}
                    </span>
                    <h3 className="text-xl font-bold text-silver mt-4 mb-2 group-hover:text-white transition-colors">
                      {blog.title}
                    </h3>
                    <p className="text-gray-400 line-clamp-2">
                      {blog.content.substring(0, 100)}...
                    </p>
                    <div className="mt-4 text-sm text-gray-500">
                      By {blog.author}
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-silver mb-4">Trending Categories</h2>
          <p className="text-gray-400 text-lg">Explore our comprehensive product categories</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <Link to={`/blogs?category=${category.name}`} className="block">
                <div className={`bg-gradient-to-br ${category.color} p-6 rounded-xl text-white text-center hover:shadow-lg hover:shadow-silver/20 transition-all duration-300`}>
                  <category.icon size={48} className="mx-auto mb-4" />
                  <h3 className="font-semibold text-lg">{category.name}</h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trending Posts Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-silver mb-4">Top Product Picks</h2>
          <p className="text-gray-400 text-lg">Most popular reviews this week</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingBlogs.map((blog, index) => (
            <motion.div
              key={blog._id}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -5 }}
            >
              <Link to={`/blogs/${blog._id}`} className="block">
                <div className="bg-gray-900/30 rounded-lg overflow-hidden border border-gray-800 hover:border-silver/50 transition-all duration-300 group">
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <h4 className="font-medium text-silver group-hover:text-white transition-colors line-clamp-2">
                      {blog.title}
                    </h4>
                    <p className="text-sm text-gray-400 mt-2">{blog.category}</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </motion.div>
  );
};

export default HomePage;