
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  X, Plus, Tag, Briefcase, User, LayoutGrid, Palette, 
  ShoppingCart, Utensils, Car, Coffee, Heart, Smartphone, 
  Zap, Home, Gift, Music, Book, Camera, Plane, CreditCard,
  TrendingUp, Users, UserCircle
} from 'lucide-react';
import { CategoryGroup, Category } from '../types';

interface CategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (category: Omit<Category, 'id'>) => void;
}

const PRESET_ICONS = [
  { id: 'Tag', icon: Tag },
  { id: 'Briefcase', icon: Briefcase },
  { id: 'User', icon: User },
  { id: 'LayoutGrid', icon: LayoutGrid },
  { id: 'TrendingUp', icon: TrendingUp },
  { id: 'Users', icon: Users },
  { id: 'UserCircle', icon: UserCircle },
  { id: 'Home', icon: Home },
  { id: 'ShoppingCart', icon: ShoppingCart },
  { id: 'Utensils', icon: Utensils },
  { id: 'Car', icon: Car },
  { id: 'Coffee', icon: Coffee },
  { id: 'Smartphone', icon: Smartphone },
  { id: 'Plane', icon: Plane },
  { id: 'CreditCard', icon: CreditCard },
  { id: 'Heart', icon: Heart },
  { id: 'Zap', icon: Zap },
  { id: 'Gift', icon: Gift },
  { id: 'Music', icon: Music },
  { id: 'Book', icon: Book },
  { id: 'Camera', icon: Camera },
];

const PRESET_COLORS = [
  '#CF202E', // Crimson
  '#00DF81', // Emerald
  '#3B82F6', // Blue
  '#A855F7', // Purple
  '#F59E0B', // Amber
  '#6366F1', // Indigo
  '#EC4899', // Pink
  '#14B8A6', // Teal
];

export const CategoryModal: React.FC<CategoryModalProps> = ({ isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    icon: 'Tag',
    color: '#CF202E',
    group: CategoryGroup.PROFESSIONAL
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return;
    onSave(formData);
    onClose();
    setFormData({
      name: '',
      icon: 'Tag',
      color: '#CF202E',
      group: CategoryGroup.PROFESSIONAL
    });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-obsidian/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="glass w-full max-w-lg rounded-3xl border border-white/10 overflow-hidden relative z-10 max-h-[90vh] flex flex-col"
      >
        <div className="flex items-center justify-between p-8 border-b border-white/5">
          <h2 className="text-2xl font-bold text-white">Nueva Categoría</h2>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
            <X className="w-6 h-6 text-gray-400" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6 overflow-y-auto">
          <div className="flex bg-charcoal/50 p-1 rounded-2xl">
            <button 
              type="button"
              onClick={() => setFormData({...formData, group: CategoryGroup.PROFESSIONAL})}
              className={`flex-1 py-3 rounded-xl transition-all font-bold ${formData.group === CategoryGroup.PROFESSIONAL ? 'bg-crimson text-white' : 'text-gray-500'}`}
            >
              Negocios
            </button>
            <button 
              type="button"
              onClick={() => setFormData({...formData, group: CategoryGroup.PERSONAL})}
              className={`flex-1 py-3 rounded-xl transition-all font-bold ${formData.group === CategoryGroup.PERSONAL ? 'bg-white/10 text-white' : 'text-gray-500'}`}
            >
              Personal
            </button>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">Nombre</label>
            <div className="relative">
              <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                className="w-full bg-charcoal/50 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-white focus:border-white/20 outline-none"
                placeholder="Ej. Marketing"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">Color de Marca</label>
            <div className="grid grid-cols-8 gap-2">
              {PRESET_COLORS.map(color => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setFormData({...formData, color})}
                  className={`w-full aspect-square rounded-full transition-all border-4 ${formData.color === color ? 'border-white' : 'border-transparent'}`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">Seleccionar Icono</label>
            <div className="grid grid-cols-7 gap-3">
              {PRESET_ICONS.map(({ id, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setFormData({...formData, icon: id})}
                  className={`flex items-center justify-center p-3 rounded-xl border transition-all ${formData.icon === id ? 'bg-crimson/20 border-crimson/50 text-crimson' : 'bg-charcoal/30 border-white/5 text-gray-500 hover:text-white'}`}
                >
                  <Icon className="w-5 h-5" />
                </button>
              ))}
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-crimson hover:bg-red-700 text-white font-bold py-5 rounded-2xl transition-all shadow-[0_10px_30px_rgba(207,32,46,0.3)] flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" /> Crear Categoría
          </button>
        </form>
      </motion.div>
    </div>
  );
};
