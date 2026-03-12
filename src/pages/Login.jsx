import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { validateLogin } from '../utils/validation';
import { Eye, EyeOff, Loader2, Sun, Moon } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { login, user } = useAuth();
  const navigate = useNavigate();

  // If already logged in, skip login page entirely
  useEffect(() => {
    if (user) {
      navigate('/projects', { replace: true });
    }
  }, [user, navigate]);



  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    
    const validationErrors = validateLogin(email, password);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    const result = await login(email, password);
    
    if (result.success) {
      navigate('/projects', { replace: true });
    } else {
      setIsSubmitting(false);
      setErrors({ form: result.message });
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary flex flex-col items-center justify-center p-4 sm:p-8 relative overflow-hidden transition-colors duration-500">
      {/* Background decoration to match Projects page */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#E3642E]/5 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-[#E3642E]/3 blur-[100px] rounded-full"></div>

      {/* Wordmark Section */}
      <div className="w-full max-w-[420px] mb-12 flex flex-col items-center">
        <div className="flex items-center gap-3 mb-6">
          <div className="flex items-center justify-center w-8 h-8 border border-[#E3642E]/40 rounded-md overflow-hidden shadow-[0_0_15px_rgba(227,100,46,0.3)]">
             <div className="w-full h-full p-[3px] flex flex-wrap gap-[2px]">
                <div className="w-[42%] h-[42%] bg-[#E3642E] opacity-70 rounded-[1px]"></div>
                <div className="w-[42%] h-[42%] bg-[#E3642E] rounded-[1px]"></div>
                <div className="w-[42%] h-[42%] bg-[#E3642E] opacity-90 rounded-[1px]"></div>
                <div className="w-[42%] h-[42%] bg-[#E3642E] opacity-50 rounded-[1px]"></div>
             </div>
          </div>
          <h1 className="text-[32px] md:text-[36px] font-bold text-text-primary tracking-tight">
            FieldCore
          </h1>
        </div>
        <div className="h-px w-32 bg-[#E3642E]/40 mb-3"></div>
        <p className="font-data text-[10px] text-text-muted tracking-[0.4em] uppercase">
          Digital Operations Hub
        </p>
      </div>

      {/* Login Card */}
      <div className="w-full max-w-[450px] bg-bg-secondary/50 backdrop-blur-xl border border-border p-8 md:p-12 relative rounded-2xl shadow-2xl transition-colors duration-500">
        <div className="flex items-center justify-between mb-10">
          <span className="font-data text-[10px] text-[#E3642E] tracking-[0.3em] font-bold">WORKSPACE ACCESS</span>
          <div className="flex gap-1">
            <div className="w-1 h-1 rounded-full bg-border"></div>
            <div className="w-1 h-1 rounded-full bg-border"></div>
            <div className="w-1 h-1 rounded-full bg-[#E3642E]"></div>
          </div>
        </div>

        <h2 className="text-[32px] md:text-[36px] font-display italic text-text-primary mb-10 leading-tight">
          Enter your <span className="text-[#E3642E]">Credentials</span>
        </h2>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="space-y-2">
            <label className="font-data text-[10px] text-text-muted tracking-[0.2em] uppercase ml-1">Identity Identifier</label>
            <div className="relative group">
              <input
                type="email"
                placeholder="OPERATOR ID"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full bg-bg-primary/50 border border-border px-5 py-4 text-[14px] text-text-primary placeholder:text-text-muted focus:border-[#E3642E] transition-all outline-none rounded-xl ${errors.email ? 'border-[#D32F2F]' : ''}`}
              />
            </div>
            {errors.email && (
              <p className="text-[#D32F2F] font-data text-[10px] mt-2 uppercase tracking-tighter">
                {errors.email}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label className="font-data text-[10px] text-text-muted tracking-[0.2em] uppercase ml-1">Security Keyphrase</label>
            <div className="relative group">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full bg-bg-primary/50 border border-border px-5 py-4 text-[14px] text-text-primary placeholder:text-text-muted focus:border-[#E3642E] transition-all outline-none rounded-xl ${errors.password ? 'border-[#D32F2F]' : ''}`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-[#E3642E] transition-colors"
              >
                {showPassword ? <EyeOff size={18} strokeWidth={1.5} /> : <Eye size={18} strokeWidth={1.5} />}
              </button>
            </div>
            {errors.password && (
              <p className="text-[#D32F2F] font-data text-[10px] mt-2 uppercase tracking-tighter">
                {errors.password}
              </p>
            )}
          </div>

          {errors.form && (
            <div className="text-[#D32F2F] font-data text-[11px] p-4 bg-[#D32F2F]/10 border border-[#D32F2F]/30 rounded-xl uppercase tracking-tight">
               System Alert: {errors.form}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#E3642E] hover:bg-[#F4753F] h-[58px] flex items-center justify-center transition-all text-[14px] font-bold tracking-[0.2em] uppercase text-white rounded-xl shadow-lg shadow-[#E3642E]/20 active:scale-[0.98]"
          >
            {isSubmitting ? (
              <Loader2 className="animate-spin text-white" size={20} />
            ) : (
              "Authorize Access"
            )}
          </button>
        </form>

        <div className="mt-12 pt-8 border-t border-border flex flex-col items-center gap-2">
           <span className="font-data text-[9px] text-text-muted uppercase tracking-[0.2em]">Restricted Beta Environment</span>
           <p className="font-body text-[11px] text-text-muted italic">
            Root: <span className="text-[#E3642E]">test@test.com</span> / Key: <span className="text-[#E3642E]">123456</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
