import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const AuthPage = ({ isRegister }) => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const config = { headers: { 'Content-Type': 'application/json' } };
      const url = isRegister ? 'http://localhost:5000/api/users' : 'http://localhost:5000/api/users/login';
      
      // For registration, we could extend this to handle profile pic uploads 
      // but let's keep it simple first:
      const { data } = await axios.post(url, formData, config);
      
      login(data);
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 p-8 bg-white rounded-2xl shadow-xl border border-gray-100">
      <h2 className="text-3xl font-black mb-6 text-center text-gray-800">
        {isRegister ? 'Join Us' : 'Welcome Back'}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {isRegister && (
          <input
            type="text"
            placeholder="Full Name"
            className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 transition-all outline-none"
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        )}
        <input
          type="email"
          placeholder="Email Address"
          className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 transition-all outline-none"
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 transition-all outline-none"
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white p-4 rounded-xl font-bold text-lg hover:bg-blue-700 active:scale-95 transition-all disabled:opacity-50"
        >
          {loading ? 'Processing...' : isRegister ? 'Create Account' : 'Login'}
        </button>
      </form>
      <p className="mt-6 text-center text-gray-500">
        {isRegister ? 'Already a member?' : 'New here?'}
        <button 
          onClick={() => navigate(isRegister ? '/login' : '/register')}
          className="ml-2 text-blue-600 font-bold hover:underline"
        >
          {isRegister ? 'Login' : 'Sign Up'}
        </button>
      </p>
    </div>
  );
};

export default AuthPage;