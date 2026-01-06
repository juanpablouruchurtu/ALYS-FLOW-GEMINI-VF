
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Building, Mail, Shield, Save, CheckCircle, Lock, KeyRound, Eye, EyeOff } from 'lucide-react';

interface ProfileViewProps {
  user: any;
  onUpdate: (data: any) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ user, onUpdate }) => {
  // Sync internal form state with user prop changes
  const [formData, setFormData] = useState({
    name: user.name,
    companyName: user.companyName,
    email: user.email
  });

  useEffect(() => {
    setFormData({
      name: user.name,
      companyName: user.companyName,
      email: user.email
    });
  }, [user.name, user.companyName, user.email]);
  
  const [passwordData, setPasswordData] = useState({
    current: '',
    new: '',
    confirm: ''
  });

  const [showPass, setShowPass] = useState({
    current: false,
    new: false,
    confirm: false
  });
  
  const [saved, setSaved] = useState(false);
  const [passError, setPassError] = useState('');
  const [passSuccess, setPassSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handlePasswordUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    setPassError('');
    setPassSuccess(false);

    if (passwordData.current !== user.password) {
      setPassError('La contraseña actual es incorrecta');
      return;
    }
    if (passwordData.new.length < 6) {
      setPassError('La nueva contraseña debe tener al menos 6 caracteres');
      return;
    }
    if (passwordData.new !== passwordData.confirm) {
      setPassError('Las contraseñas no coinciden');
      return;
    }

    onUpdate({ password: passwordData.new });
    setPassSuccess(true);
    setPasswordData({ current: '', new: '', confirm: '' });
    setShowPass({ current: false, new: false, confirm: false });
    setTimeout(() => setPassSuccess(false), 3000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-12 animate-in fade-in duration-500">
      <header className="text-center space-y-4">
        <div className="inline-flex relative">
          <div className="w-24 h-24 rounded-full bg-crimson flex items-center justify-center text-white text-3xl font-bold shadow-[0_0_30_px_rgba(207,32,46,0.3)]">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div className="absolute bottom-0 right-0 w-8 h-8 bg-emerald rounded-full border-4 border-obsidian flex items-center justify-center">
            <Shield className="w-4 h-4 text-obsidian" />
          </div>
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{user.name}</h1>
          <p className="text-gray-500">Gestión de Perfil Activa</p>
        </div>
      </header>

      {/* General Information */}
      <div className="glass p-10 rounded-[32px] border border-white/5">
        <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
          <User className="w-5 h-5 text-crimson" /> Información General
        </h3>
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">Nombre Completo</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                <input 
                  type="text" 
                  className="w-full bg-charcoal/50 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-white focus:border-crimson outline-none transition-colors"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">Nombre de la Empresa</label>
              <div className="relative">
                <Building className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                <input 
                  type="text" 
                  className="w-full bg-charcoal/50 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-white focus:border-crimson outline-none transition-colors"
                  value={formData.companyName}
                  onChange={e => setFormData({...formData, companyName: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">Email (Privado)</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input 
                  type="email" 
                  disabled
                  className="w-full bg-obsidian border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-gray-500 cursor-not-allowed"
                  value={formData.email}
                />
              </div>
            </div>
          </div>

          <button 
            type="submit"
            className={`w-full font-bold py-5 rounded-2xl transition-all flex items-center justify-center gap-2 ${
              saved ? 'bg-emerald text-white' : 'bg-crimson hover:bg-red-700 text-white shadow-[0_10px_30px_rgba(207,32,46,0.3)]'
            }`}
          >
            {saved ? <CheckCircle className="w-5 h-5" /> : <Save className="w-5 h-5" />}
            {saved ? 'Cambios Guardados' : 'Guardar Cambios'}
          </button>
        </form>
      </div>

      {/* Security Section */}
      <div className="glass p-10 rounded-[32px] border border-white/5">
        <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
          <KeyRound className="w-5 h-5 text-crimson" /> Seguridad
        </h3>
        <form onSubmit={handlePasswordUpdate} className="space-y-6">
          <div className="space-y-4">
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
              <input 
                type={showPass.current ? "text" : "password"} 
                placeholder="Contraseña actual"
                className="w-full bg-charcoal/50 border border-white/5 rounded-2xl py-4 pl-12 pr-12 text-white focus:border-crimson outline-none transition-colors"
                value={passwordData.current}
                onChange={e => setPasswordData({...passwordData, current: e.target.value})}
              />
              <button
                type="button"
                onClick={() => setShowPass({...showPass, current: !showPass.current})}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
              >
                {showPass.current ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
              <input 
                type={showPass.new ? "text" : "password"} 
                placeholder="Nueva contraseña"
                className="w-full bg-charcoal/50 border border-white/5 rounded-2xl py-4 pl-12 pr-12 text-white focus:border-crimson outline-none transition-colors"
                value={passwordData.new}
                onChange={e => setPasswordData({...passwordData, new: e.target.value})}
              />
              <button
                type="button"
                onClick={() => setShowPass({...showPass, new: !showPass.new})}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
              >
                {showPass.new ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
              <input 
                type={showPass.confirm ? "text" : "password"} 
                placeholder="Confirmar nueva contraseña"
                className="w-full bg-charcoal/50 border border-white/5 rounded-2xl py-4 pl-12 pr-12 text-white focus:border-crimson outline-none transition-colors"
                value={passwordData.confirm}
                onChange={e => setPasswordData({...passwordData, confirm: e.target.value})}
              />
              <button
                type="button"
                onClick={() => setShowPass({...showPass, confirm: !showPass.confirm})}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
              >
                {showPass.confirm ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {passError && <p className="text-crimson text-sm font-bold pl-2">{passError}</p>}
          
          <button 
            type="submit"
            className={`w-full font-bold py-5 rounded-2xl transition-all flex items-center justify-center gap-2 ${
              passSuccess ? 'bg-emerald text-white' : 'bg-charcoal hover:bg-white/5 text-white border border-white/5'
            }`}
          >
            {passSuccess ? <CheckCircle className="w-5 h-5" /> : <Save className="w-5 h-5" />}
            {passSuccess ? 'Contraseña Actualizada' : 'Cambiar Contraseña'}
          </button>
        </form>
      </div>

      <div className="p-8 bg-charcoal/30 rounded-3xl border border-white/5 flex items-center gap-6">
        <div className="p-4 bg-emerald/10 rounded-2xl">
          <Shield className="w-8 h-8 text-emerald" />
        </div>
        <div>
          <h4 className="font-bold">Privacidad Total</h4>
          <p className="text-sm text-gray-500">ALYZ Flow nunca envía tus datos financieros a servidores externos. Todo se queda en tu dispositivo.</p>
        </div>
      </div>
    </div>
  );
};
