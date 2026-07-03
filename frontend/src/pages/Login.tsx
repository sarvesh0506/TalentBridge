import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { ShieldCheck, Lock, Mail, Loader2, ArrowRight } from 'lucide-react';

export const Login: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Connect to Nginx gateway proxy which forwards /api/v1/auth/login
      const response = await axios.post('/api/v1/auth/login', { username, password });
      const { token, id, username: uname, email, roles } = response.data;
      
      login(token, { id, username: uname, email, roles });
      
      // Route based on user role
      const primaryRole = roles[0];
      if (primaryRole === 'ROLE_STUDENT') {
        navigate('/student/dashboard');
      } else if (primaryRole === 'ROLE_PLACEMENT_OFFER') {
        navigate('/officer/dashboard');
      } else if (primaryRole === 'ROLE_HR' || primaryRole === 'ROLE_COMPANY') {
        navigate('/company/dashboard');
      } else if (primaryRole === 'ROLE_ADMIN') {
        navigate('/admin/dashboard');
      } else {
        navigate('/student/dashboard');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Invalid username or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-6 py-12 gradient-bg">
      <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-primary/20 blur-[100px]" />
      <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-purple-500/20 blur-[100px]" />

      <div className="relative w-full max-w-md rounded-2xl border border-white/20 glass p-8 shadow-2xl transition-all duration-300 hover:shadow-primary/5">
        
        {/* Brand header */}
        <div className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white font-extrabold shadow-lg shadow-primary/20 mb-4 animate-pulse-slow">
            TB
          </div>
          <h2 className="text-2xl font-bold text-foreground">Welcome Back</h2>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Sign in to TalentBridge AI Placement Ecosystem
          </p>
        </div>

        {error && (
          <div className="mt-6 flex items-center gap-2 rounded-lg bg-destructive/10 p-3 text-sm text-destructive font-medium border border-destructive/20">
            <ShieldCheck className="h-5 w-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="text-xs font-semibold text-foreground/80 uppercase tracking-wider block mb-1">
              Username or Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="enter roll number or email"
                className="w-full rounded-lg border border-input bg-background/50 py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors"
                disabled={loading}
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-foreground/80 uppercase tracking-wider block mb-1">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-input bg-background/50 py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors"
                disabled={loading}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 hover:bg-primary/95 transition-all duration-300 disabled:opacity-50 mt-8"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                <span>Sign In</span>
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-xs text-muted-foreground">
            Don't have an account?{' '}
            <span
              onClick={() => navigate('/register')}
              className="font-semibold text-primary cursor-pointer hover:underline"
            >
              Sign up now
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};
