import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, User, Tag, Share2 } from 'lucide-react';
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

const BlogDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [relatedBlogs, setRelatedBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchBlog();
      fetchRelatedBlogs();
    }
  }, [id]);

  const fetchBlog = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/blogs/${id}`);
      setBlog(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching blog:', error);
      setLoading(false);
    }
  };

  const fetchRelatedBlogs = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/blogs?limit=3');
      setRelatedBlogs(response.data.filter((b: Blog) => b._id !== id));
    } catch (error) {
      console.error('Error fetching related blogs:', error);
    }
  };

  if (loading) {
    return (
      <div className="pt-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="animate-pulse">
          <div className="h-64 bg-gray-800 rounded-lg mb-8"></div>
          <div className="h-8 bg-gray-800 rounded mb-4"></div>
          <div className="h-4 bg-gray-800 rounded mb-2"></div>
          <div className="h-4 bg-gray-800 rounded mb-2"></div>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="pt-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
        <p className="text-gray-400 text-lg">Blog not found.</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="pt-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto"
    >
      {/* Back Button */}
      <motion.div
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <Link
          to="/blogs"
          className="inline-flex items-center text-gray-400 hover:text-silver transition-colors"
        >
          <ArrowLeft className="mr-2" size={20} />
          Back to Blogs
        </Link>
      </motion.div>

      {/* Article Header */}
      <motion.header
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="mb-12"
      >
        <div className="aspect-video rounded-xl overflow-hidden mb-8">
          <img
            src={blog.image}
            alt={blog.title}
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="flex items-center space-x-4 mb-6">
          <span className="bg-silver/10 text-silver px-3 py-1 rounded-full text-sm font-medium">
            {blog.category}
          </span>
          {blog.trending && (
            <span className="bg-orange-400/10 text-orange-400 px-3 py-1 rounded-full text-sm font-medium">
              Trending
            </span>
          )}
          {blog.featured && (
            <span className="bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full text-sm font-medium">
              Featured
            </span>
          )}
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-silver mb-6 leading-tight">
          {blog.title}
        </h1>

        <div className="flex flex-wrap items-center gap-6 text-gray-400 mb-8">
          <div className="flex items-center">
            <User size={16} className="mr-2" />
            {blog.author}
          </div>
          <div className="flex items-center">
            <Calendar size={16} className="mr-2" />
            {new Date(blog.createdAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </div>
          <button className="flex items-center hover:text-silver transition-colors">
            <Share2 size={16} className="mr-2" />
            Share
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {blog.tags.map(tag => (
            <span
              key={tag}
              className="flex items-center bg-gray-800/50 text-gray-300 px-3 py-1 rounded-full text-sm"
            >
              <Tag size={12} className="mr-1" />
              {tag}
            </span>
          ))}
        </div>
      </motion.header>

      {/* Article Content */}
      <motion.article
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="prose prose-lg prose-invert max-w-none mb-16"
      >
        <div className="text-gray-300 leading-relaxed text-lg">
          {blog.content.split('\n').map((paragraph, index) => (
            <p key={index} className="mb-6">
              {paragraph}
            </p>
          ))}
        </div>
      </motion.article>

      {/* Related Articles */}
      <motion.section
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mb-20"
      >
        <h2 className="text-3xl font-bold text-silver mb-8">Related Articles</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedBlogs.slice(0, 3).map((relatedBlog, index) => (
            <motion.div
              key={relatedBlog._id}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              whileHover={{ y: -5 }}
            >
              <Link to={`/blogs/${relatedBlog._id}`} className="block group">
                <article className="bg-gray-900/30 rounded-lg overflow-hidden border border-gray-800 hover:border-silver/30 transition-all duration-300">
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={relatedBlog.image}
                      alt={relatedBlog.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <span className="text-silver text-sm bg-silver/10 px-2 py-1 rounded-full">
                      {relatedBlog.category}
                    </span>
                    <h3 className="font-bold text-silver mt-3 mb-2 group-hover:text-white transition-colors line-clamp-2">
                      {relatedBlog.title}
                    </h3>
                    <p className="text-gray-400 text-sm line-clamp-2">
                      {relatedBlog.content.substring(0, 80)}...
                    </p>
                  </div>
                </article>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </motion.div>
  );
};

export default BlogDetailPage;