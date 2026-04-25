import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from '../api/auth';
import toast from 'react-hot-toast';

const Register = () => {
  const [formData, setFormData] = useState({
    userName: '',
    email: '',
    password: '',
    role: 'student'
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await registerUser(formData);
      toast.success('Registration successful! Please login.');
      navigate('/login');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-10 rounded-3xl mt-12 border-2 border-indigo-100">
      <h1 className="text-3xl font-bold mb-8 text-center text-indigo-950">Join EduPlatform</h1>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-bold text-indigo-900 mb-2">Username</label>
          <input
            type="text"
            name="userName"
            required
            className="w-full px-5 py-3.5 bg-indigo-50 border-2 border-transparent rounded-xl focus:bg-white focus:border-indigo-600 outline-none transition-all duration-200 text-indigo-950 font-medium"
            placeholder="johndoe"
            value={formData.userName}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-indigo-900 mb-2">Email</label>
          <input
            type="email"
            name="email"
            required
            className="w-full px-5 py-3.5 bg-indigo-50 border-2 border-transparent rounded-xl focus:bg-white focus:border-indigo-600 outline-none transition-all duration-200 text-indigo-950 font-medium"
            placeholder="john@example.com"
            value={formData.email}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-indigo-900 mb-2">Password</label>
          <input
            type="password"
            name="password"
            required
            minLength="6"
            className="w-full px-5 py-3.5 bg-indigo-50 border-2 border-transparent rounded-xl focus:bg-white focus:border-indigo-600 outline-none transition-all duration-200 text-indigo-950 font-medium"
            placeholder="••••••••"
            value={formData.password}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-indigo-900 mb-2">Role</label>
          <select
            name="role"
            className="w-full px-5 py-3.5 bg-indigo-50 border-2 border-transparent rounded-xl focus:bg-white focus:border-indigo-600 outline-none transition-all duration-200 text-indigo-950 font-medium appearance-none"
            value={formData.role}
            onChange={handleChange}
          >
            <option value="student">Student</option>
            <option value="teacher">Teacher</option>
          </select>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-colors duration-200 active:scale-95 disabled:opacity-50 mt-6"
        >
          {loading ? 'Creating Account...' : 'Register'}
        </button>
      </form>
      <p className="text-center mt-8 text-indigo-500 font-medium">
        Already have an account?{' '}
        <Link to="/login" className="text-indigo-600 hover:text-indigo-800 transition-colors duration-200">Login</Link>
      </p>
    </div>
  );
};

export default Register;
