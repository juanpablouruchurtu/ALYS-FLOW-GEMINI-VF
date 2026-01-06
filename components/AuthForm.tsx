
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Logo } from './Logo';
import { User, LogIn, Mail, Lock, Building, AlertCircle, ArrowLeft, Eye, EyeOff } from 'lucide-react';

interface AuthFormProps {
  onBack: () => void;
  onAuthSuccess: (user: any) => void;
  accounts: any[];
  onRegister: (data: any) => void;
}

export const AuthForm: React.FC<AuthFormProps> = ({ onBack, onAuthSuccess, accounts, onRegister }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    company: ''
  });
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const sanitizedEmail = formData.email.trim().toLowerCase();

    if (mode === 'login') {
      // Robust comparison: normalize both stored and input emails
      const user = accounts.find(a => 
        a.email.trim().toLowerCase() === sanitizedEmail && 
        a.password === formData.password
      );

      if (user) {
        onAuthSuccess(user);
      } else {
        setError('El correo o la contraseña son incorrectos. Verifica tus datos.');
      }
    } else {
      if (!formData.name || !formData.email || !formData.password || !formData.company) {
        setError('Todos los campos son obligatorios para crear tu cuenta.');
        return;
      }
      
      // Case-insensitive check for existing account
      if (accounts.some(a => a.email.trim().toLowerCase() === sanitizedEmail)) {
        setError('Este correo electrónico ya está registrado.');
        return;
      }
      
      onRegister({
        id: crypto.randomUUID(),
        name: formData.name,
        email: sanitizedEmail,
        password: formData.password,
        companyName: formData.company
      });
    }
  };

  return (
    <div className="min-h-screen bg-obsidian flex flex-col items-center justify-center p-6 relative">
      <button 
        onClick={onBack}
        className="absolute top-8 left-8 flex items-center gap-2 text-gray-500 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-5 h-5" /> Volver
      </button>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="flex justify-center mb-12">
          <Logo />
        </div>

        <div className="glass p-8 rounded-3xl border border-white/5 shadow-2xl">
          <div className="flex mb-8 bg-charcoal/50 p-1 rounded-2xl">
            <button 
              onClick={() => { setMode('login'); setError(''); setShowPassword(false); }}
              className={`flex-1 py-3 rounded-xl transition-all font-semibold ${mode === 'login' ? 'bg-crimson text-white shadow-lg' : 'text-gray-500 hover:text-gray-300'}`}
            >
              Entrar
            </button>
            <button 
              onClick={() => { setMode('register'); setError(''); setShowPassword(false); }}
              className={`flex-1 py-3 rounded-xl transition-all font-semibold ${mode === 'register' ? 'bg-crimson text-white shadow-lg' : 'text-gray-500 hover:text-gray-300'}`}
            >
              Registro
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <AnimatePresence mode="wait">
              {mode === 'register' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-5"
                >
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                    <input 
                      type="text" 
                      placeholder="Tu nombre real"
                      className="w-full bg-charcoal/50 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-white focus:border-crimson outline-none transition-colors"
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="relative">
                    <Building className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                    <input 
                      type="text" 
                      placeholder="Nombre de tu empresa / proyecto"
                      className="w-full bg-charcoal/50 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-white focus:border-crimson outline-none transition-colors"
                      value={formData.company}
                      onChange={e => setFormData({...formData, company: e.target.value})}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
              <input 
                type="email" 
                placeholder="ejemplo@correo.com"
                className="w-full bg-charcoal/50 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-white focus:border-crimson outline-none transition-colors"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="Tu contraseña secreta"
                className="w-full bg-charcoal/50 border border-white/5 rounded-2xl py-4 pl-12 pr-12 text-white focus:border-crimson outline-none transition-colors"
                value={formData.password}
                onChange={e => setFormData({...formData, password: e.target.value})}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            {error && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-2 text-crimson text-sm bg-crimson/10 p-4 rounded-xl border border-crimson/20"
              >
                <AlertCircle className="w-5 h-5 flex-shrink-0" /> {error}
              </motion.div>
            )}

            <button 
              type="submit"
              className="w-full bg-crimson hover:bg-red-700 text-white font-bold py-5 rounded-2xl transition-all shadow-[0_10px_30px_rgba(207,32,46,0.3)] flex items-center justify-center gap-2 active:scale-95"
            >
              {mode === 'login' ? <LogIn className="w-5 h-5" /> : null}
              {mode === 'login' ? 'Acceder a ALYZ' : 'Completar Registro'}
            </button>
          </form>
          
          <p className="text-center text-gray-500 text-xs mt-8">
            {mode === 'login' ? '¿No tienes cuenta? Cambia a registro arriba.' : '¿Ya tienes cuenta? Entra con tus datos.'}
          </p>
        </div>
      </motion.div>
    </div>
  );
};
