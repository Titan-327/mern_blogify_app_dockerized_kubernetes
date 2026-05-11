import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Heart, MessageCircle, Calendar, ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/blogs');
        setBlogs(data);
      } catch (err) {
        console.error("Error fetching blogs", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  const handleLike = async (id) => {
    if (!user) return alert("Please login to like!");
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.put(`http://localhost:5000/api/blogs/${id}/like`, {}, config);
      setBlogs(blogs.map(blog => blog._id === id ? { ...blog, likes: data } : blog));
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
      <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      <p className="text-gray-400 font-medium animate-pulse">Loading Feed...</p>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Header Section */}
      <header className="mb-16">
        <div className="flex items-center gap-2 text-blue-600 mb-4">
          <Sparkles size={18} />
          <span className="text-xs font-black uppercase tracking-[0.3em]">Latest Stories</span>
        </div>
        <h1 className="text-5xl md:text-6xl font-black text-gray-900 tracking-tight leading-none">
          Insights & <span className="text-gray-400 italic font-serif">Perspectives.</span>
        </h1>
      </header>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {blogs.map((blog) => (
          <article 
            key={blog._id} 
            className="group flex flex-col bg-white rounded-[2.5rem] border border-gray-100 overflow-hidden hover:shadow-[0_20px_50px_rgba(0,0,0,0.05)] transition-all duration-500"
          >
            {/* Image Wrap */}
            {blog.blogImage?.url && (
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={blog.blogImage.url} 
                  alt={blog.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
                />
                {!blog.isPublic && (
                  <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                    Private
                  </div>
                )}
              </div>
            )}
            
            <div className="p-8 flex flex-col flex-grow">
              {/* Meta info */}
              <div className="flex items-center gap-3 mb-6">
                <img 
                  src={blog.user?.profilePic?.url || 'https://via.placeholder.com/150'} 
                  className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm ring-1 ring-gray-100" 
                  alt="" 
                />
                <div>
                  <h4 className="text-sm font-black text-gray-900 leading-none mb-1">{blog.user?.name}</h4>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1">
                    <Calendar size={10} /> {new Date(blog.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>

              {/* Text Content */}
              <div className="flex-grow">
                <h3 className="text-2xl font-black text-gray-900 mb-3 leading-tight group-hover:text-blue-600 transition-colors">
                  {blog.title}
                </h3>
                <p className="text-gray-500 text-sm line-clamp-3 mb-8 leading-relaxed">
                  {blog.content}
                </p>
              </div>

              {/* Interactions Footer */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                <div className="flex items-center gap-5">
                  <button 
                    onClick={() => handleLike(blog._id)}
                    className={`flex items-center gap-1.5 transition-all active:scale-90 ${
                      blog.likes.includes(user?._id) ? 'text-red-500' : 'text-gray-400 hover:text-red-500'
                    }`}
                  >
                    <Heart 
                      size={20} 
                      fill={blog.likes.includes(user?._id) ? "currentColor" : "none"} 
                      strokeWidth={2.5} 
                    />
                    <span className="text-sm font-black">{blog.likes.length}</span>
                  </button>
                  
                  <div className="flex items-center gap-1.5 text-gray-400">
                    <MessageCircle size={20} strokeWidth={2.5} />
                    <span className="text-sm font-black">{blog.comments.length}</span>
                  </div>
                </div>
                
                <Link 
                  to={`/blog/${blog._id}`} 
                  className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-900 hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                >
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Home;