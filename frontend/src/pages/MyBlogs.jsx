import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import BlogCard from '../components/BlogCard';
import { 
  PlusCircle, 
  BookOpen, 
  EyeOff, 
  Eye, 
  Layers,
  Search
} from 'lucide-react';
import { Link } from 'react-router-dom';

const MyBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchMyBlogs = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        const { data } = await axios.get('http://localhost:5000/api/blogs/myblogs', config);
        setBlogs(data);
      } catch (err) {
        console.error("Error fetching library:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMyBlogs();
  }, [user]);

  const filteredBlogs = blogs.filter(blog => 
    blog.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = {
    total: blogs.length,
    public: blogs.filter(b => b.isPublic).length,
    private: blogs.filter(b => !b.isPublic).length,
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
      <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      <p className="text-gray-400 font-bold tracking-widest text-xs uppercase animate-pulse">Accessing your archive</p>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Dashboard Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h1 className="text-5xl font-black text-gray-900 tracking-tighter mb-2">My Library</h1>
          <p className="text-gray-500 font-medium">Manage and monitor your published perspectives.</p>
        </div>
        <Link to="/create" className="flex items-center gap-2 bg-gray-900 text-white px-8 py-4 rounded-2xl font-black hover:bg-blue-600 transition-all shadow-xl shadow-gray-200 active:scale-95">
          <PlusCircle size={20} /> Create New Story
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
        <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center"><Layers size={24} /></div>
          <div>
            <p className="text-2xl font-black text-gray-900">{stats.total}</p>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Total Posts</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center"><Eye size={24} /></div>
          <div>
            <p className="text-2xl font-black text-gray-900">{stats.public}</p>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Public</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center"><EyeOff size={24} /></div>
          <div>
            <p className="text-2xl font-black text-gray-900">{stats.private}</p>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Private</p>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative mb-10">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
        <input 
          type="text"
          placeholder="Search your library..."
          className="w-full pl-14 pr-6 py-5 bg-white border border-gray-100 rounded-[1.5rem] outline-none focus:border-blue-500 transition-all font-medium text-gray-700 shadow-sm"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Blog Grid */}
      {filteredBlogs.length === 0 ? (
        <div className="text-center py-32 bg-white rounded-[3rem] border-2 border-dashed border-gray-100">
          <BookOpen className="mx-auto text-gray-200 mb-4" size={64} />
          <h2 className="text-2xl font-black text-gray-400">No stories found</h2>
          <Link to="/create" className="inline-block mt-8 text-blue-600 font-black hover:underline">Write your first post →</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredBlogs.map(blog => (
            <BlogCard key={blog._id} blog={blog} currentUserId={user._id} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBlogs;