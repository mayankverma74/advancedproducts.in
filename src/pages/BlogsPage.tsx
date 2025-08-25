import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Filter } from 'lucide-react';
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

const BlogsPage: React.FC = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchParams] = useSearchParams();

  useEffect(() => {
    fetchBlogs();
    fetchCategories();
    
    // Check if category is provided in URL params
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
  }, [searchParams]);

  useEffect(() => {
    fetchBlogs();
  }, [selectedCategory]);

  const fetchBlogs = async () => {
    try {
      const url = selectedCategory === 'All' 
        ? 'http://localhost:5000/api/blogs'
        : `http://localhost:5000/api/blogs?category=${selectedCategory}`;
      
      const response = await axios.get(url);
      setBlogs(response.data);
    } catch (error) {
      console.error('Error fetching blogs:', error);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/categories');
      setCategories(['All', ...response.data]);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const filteredBlogs = blogs.filter(blog =>
    blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    blog.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
    blog.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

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
          Tech Blog & Reviews
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Dive deep into the world of technology with our comprehensive reviews, 
          buying guides, and expert insights.
        </p>
      </motion.div>

      {/* Search and Filter */}
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mb-12"
      >
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search blogs, reviews, guides..."
              className="w-full pl-10 pr-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-silver placeholder-gray-400 focus:outline-none focus:border-silver/50 focus:ring-1 focus:ring-silver/50"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="text-gray-400" size={20} />
            <select
              className="px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-silver focus:outline-none focus:border-silver/50 focus:ring-1 focus:ring-silver/50"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-silver text-black'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-silver'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Blog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
        {filteredBlogs.map((blog, index) => (
          <motion.div
            key={blog._id}
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ y: -10 }}
            className="group"
          >
            <Link to={`/blogs/${blog._id}`} className="block">
              <article className="bg-gray-900/30 rounded-xl overflow-hidden border border-gray-800 hover:border-silver/30 transition-all duration-300 hover:shadow-2xl hover:shadow-silver/10">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-silver text-sm font-medium bg-silver/10 px-3 py-1 rounded-full">
                      {blog.category}
                    </span>
                    {blog.trending && (
                      <span className="text-orange-400 text-xs font-medium bg-orange-400/10 px-2 py-1 rounded-full">
                        Trending
                      </span>
                    )}
                  </div>
                  <h2 className="text-xl font-bold text-silver mb-3 group-hover:text-white transition-colors line-clamp-2">
                    {blog.title}
                  </h2>
                  <p className="text-gray-400 mb-4 line-clamp-3">
                    {blog.content.substring(0, 120)}...
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>By {blog.author}</span>
                    <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {blog.tags.slice(0, 3).map(tag => (
                      <span
                        key={tag}
                        className="text-xs text-gray-400 bg-gray-800/50 px-2 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Link>
          </motion.div>
        ))}
      </div>

      {filteredBlogs.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20"
        >
          <p className="text-gray-400 text-lg">No blogs found matching your criteria.</p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default BlogsPage;