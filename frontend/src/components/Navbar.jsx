import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { 
  LogOut, 
  PenSquare, 
  Menu, 
  X, 
  User, 
  BookOpen, 
  Layout
} from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  // Shared classes for Nav Links
  const navLinkClass = (path) => `
    px-4 py-2 rounded-lg text-sm font-bold transition-all duration-200
    ${isActive(path) ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-100 hover:text-black'}
  `;

  return (
    <nav className="fixed top-0 w-full bg-white border-b border-gray-100 z-[100] h-16 flex items-center">
      <div className="max-w-7xl mx-auto px-4 md:px-6 w-full flex items-center justify-between">
        
        {/* 1. Logo Section */}
        <Link to="/" className="flex items-center gap-2" onClick={() => setMobileMenuOpen(false)}>
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-md">
            <Layout className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-black tracking-tighter text-gray-900">
            Blogify
          </span>
        </Link>

        {/* 2. Desktop Navigation (Visible on Tablet & Laptop) */}
        <div className="hidden md:flex items-center gap-2">
          <Link to="/" className={navLinkClass('/')}>Feed</Link>
          
          {user ? (
            <>
              <Link to="/my-blogs" className={navLinkClass('/my-blogs')}>My Blogs</Link>
              <Link to="/create" className={navLinkClass('/create')}>
                <div className="flex items-center gap-1.5">
                  <PenSquare size={16} /> Create Blog
                </div>
              </Link>
              <Link to="/profile" className={navLinkClass('/profile')}>
                <div className="flex items-center gap-1.5">
                  <User size={16} /> My Profile
                </div>
              </Link>
            </>
          ) : null}
        </div>

        {/* 3. Right Side Actions (Auth) */}
        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 text-sm font-bold text-red-500 hover:bg-red-50 px-4 py-2 rounded-lg transition-colors cursor-pointer"
            >
              <LogOut size={18} /> Logout
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login" className="text-sm font-bold text-gray-500 hover:text-black px-4 py-2">Sign In</Link>
              <Link to="/register" className="bg-gray-900 text-white px-5 py-2 rounded-lg text-sm font-bold hover:bg-blue-600 transition-all active:scale-95 shadow-lg shadow-gray-200">
                Register
              </Link>
            </div>
          )}
        </div>

        {/* 4. Mobile Sandwich Bar (Only visible on Mobile) */}
        <button 
          className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* 5. Mobile Sidebar Menu */}
      <div className={`fixed inset-y-0 right-0 w-64 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out z-[110] md:hidden ${
        mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="p-6 flex flex-col h-full">
          <div className="flex items-center justify-between mb-8">
            <span className="font-black text-gray-400 uppercase tracking-widest text-xs">Menu</span>
            <button onClick={() => setMobileMenuOpen(false)}><X size={24} /></button>
          </div>

          <div className="flex flex-col gap-4">
            <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-xl font-bold text-gray-800">Feed</Link>
            
            {user ? (
              <>
                <Link to="/my-blogs" onClick={() => setMobileMenuOpen(false)} className="text-xl font-bold text-gray-800">My Library</Link>
                <Link to="/create" onClick={() => setMobileMenuOpen(false)} className="text-xl font-bold text-gray-800">Create New</Link>
                <Link to="/profile" onClick={() => setMobileMenuOpen(false)} className="text-xl font-bold text-gray-800">My Profile</Link>
                <div className="h-px bg-gray-100 my-2"></div>
                <button onClick={handleLogout} className="text-left text-xl font-bold text-red-500 flex items-center gap-2">
                   Logout
                </button>
              </>
            ) : (
              <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="bg-blue-600 text-white p-4 rounded-xl text-center font-bold">
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
      
      {/* Overlay for mobile menu */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[105] md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        ></div>
      )}
    </nav>
  );
};

export default Navbar;