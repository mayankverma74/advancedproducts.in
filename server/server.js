import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected Successfully');
  } catch (error) {
    console.error('MongoDB Connection Error:', error.message);
    process.exit(1);
  }
};

// Blog Schema
const blogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  category: { type: String, required: true },
  author: { type: String, required: true },
  tags: [String],
  featured: { type: Boolean, default: false },
  trending: { type: Boolean, default: false },
  image: String,
  createdAt: { type: Date, default: Date.now }
});

const Blog = mongoose.model('Blog', blogSchema);

// Sample data insertion function
const insertSampleData = async () => {
  try {
    const count = await Blog.countDocuments();
    if (count === 0) {
      const sampleBlogs = [
        {
          title: "iPhone 15 Pro Max: Complete Review",
          content: "An in-depth analysis of Apple's flagship smartphone with titanium design and advanced camera system.",
          category: "Mobiles",
          author: "Tech Reviewer",
          tags: ["iPhone", "Apple", "Smartphone", "Review"],
          featured: true,
          trending: true,
          image: "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg"
        },
        {
          title: "MacBook Pro M3: Performance Unleashed",
          content: "Testing the latest MacBook Pro with M3 chip and its revolutionary performance capabilities.",
          category: "Laptops",
          author: "Tech Expert",
          tags: ["MacBook", "M3", "Apple", "Laptop"],
          featured: true,
          image: "https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg"
        },
        {
          title: "Samsung Galaxy Tab S9: Tablet Excellence",
          content: "Comprehensive review of Samsung's latest tablet with S Pen and productivity features.",
          category: "Tablets",
          author: "Mobile Analyst",
          tags: ["Samsung", "Galaxy Tab", "Android", "Tablet"],
          trending: true,
          image: "https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg"
        },
        {
          title: "AirPods Pro 2: Audio Revolution",
          content: "Deep dive into Apple's latest wireless earbuds with advanced noise cancellation.",
          category: "Accessories",
          author: "Audio Expert",
          tags: ["AirPods", "Audio", "Wireless", "Apple"],
          image: "https://images.pexels.com/photos/3825581/pexels-photo-3825581.jpeg"
        },
        {
          title: "Smart Home Setup Guide 2024",
          content: "Complete guide to setting up your smart home with the latest IoT devices.",
          category: "Smart Devices",
          author: "Smart Home Specialist",
          tags: ["Smart Home", "IoT", "Automation", "Guide"],
          featured: true,
          image: "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg"
        }
      ];
      
      await Blog.insertMany(sampleBlogs);
      console.log('Sample blog data inserted');
    }
  } catch (error) {
    console.error('Error inserting sample data:', error);
  }
};

// Routes
app.get('/api/blogs', async (req, res) => {
  try {
    const { category, featured, trending, limit } = req.query;
    let query = {};
    
    if (category) query.category = category;
    if (featured === 'true') query.featured = true;
    if (trending === 'true') query.trending = true;
    
    let blogs = Blog.find(query).sort({ createdAt: -1 });
    
    if (limit) blogs = blogs.limit(parseInt(limit));
    
    const result = await blogs.exec();
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.get('/api/blogs/:id', async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: 'Blog not found' });
    }
    res.json(blog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post('/api/blogs', async (req, res) => {
  try {
    const blog = new Blog(req.body);
    const savedBlog = await blog.save();
    res.status(201).json(savedBlog);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

app.get('/api/categories', async (req, res) => {
  try {
    const categories = await Blog.distinct('category');
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
  try {
    // Here you would typically save to database or send email
    console.log('Contact form submission:', req.body);
    res.json({ message: 'Message sent successfully!' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Start server
const startServer = async () => {
  await connectDB();
  await insertSampleData();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();