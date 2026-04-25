import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from '../api/auth';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await loginUser(formData);
      login(data.user, data.token);
      toast.success('Logged in successfully!');
      navigate('/');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-10 rounded-3xl mt-12 border-2 border-indigo-100 shadow-lg">
      <h1 className="text-3xl font-bold mb-8 text-center text-indigo-950">Welcome Back</h1>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-bold text-indigo-900 mb-2">Email</label>
          <input
            type="email"
            name="email"
            required
            className="w-full px-5 py-3.5 bg-indigo-50 border-2 border-transparent rounded-xl focus:bg-white focus:border-indigo-600 outline-none transition-all duration-200 text-indigo-950 font-medium placeholder:text-indigo-300"
            placeholder="john@example.com"
            value={formData.email}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-indigo-900 mb-2">Password</label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              required
              className="w-full px-5 py-3.5 bg-indigo-50 border-2 border-transparent rounded-xl focus:bg-white focus:border-indigo-600 outline-none transition-all duration-200 text-indigo-950 font-medium pr-12"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-indigo-400 hover:text-indigo-600 transition-colors"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-colors duration-200 active:scale-[0.98] disabled:opacity-50 mt-6 flex items-center justify-center gap-2"
        >
          {loading && <Loader2 size={20} className="animate-spin" />}
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
      <p className="text-center mt-8 text-indigo-500 font-medium">
        Don't have an account?{' '}
        <Link to="/register" className="text-indigo-600 hover:text-indigo-800 transition-colors duration-200 font-semibold">Register</Link>
      </p>
    </div>
  );
};

export default Login;
