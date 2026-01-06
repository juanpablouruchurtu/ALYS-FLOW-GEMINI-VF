
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, Trash2, Briefcase, User, Edit2, Tag, LayoutGrid,
  TrendingUp, Users, UserCircle, Home, ShoppingCart, Utensils, 
  Car, Coffee, Smartphone, Plane, CreditCard, Heart, Zap, 
  Gift, Music, Book, Camera 
} from 'lucide-react';
import { Category, CategoryGroup } from '../types';
import { CategoryModal } from './CategoryModal';

interface CategoriesViewProps {
  categories: Category[];
  onDelete: (id: string) => void;
  onAdd: (data: Omit<Category, 'id'>) => void;
}

const IconMapper: Record<string, any> = {
  Briefcase, User, Tag, LayoutGrid, TrendingUp, Users, UserCircle, 
  Home, ShoppingCart, Utensils, Car, Coffee, Smartphone, Plane, 
  CreditCard, Heart, Zap, Gift, Music, Book, Camera
};

export const CategoriesView: React.FC<CategoriesViewProps> = ({ categories, onDelete, onAdd }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const groups = [
    { id: CategoryGroup.PROFESSIONAL, label: 'Negocios', icon: Briefcase },
    { id: CategoryGroup.PERSONAL, label: 'Personal', icon: User },
  ];

  return (
    <div className="space-y-12 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Categorías</h1>
          <p className="text-gray-500">Organiza tus ingresos y gastos</p>
        </div>
        <button 
          className="bg-white/5 hover:bg-white/10 text-white px-6 py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 border border-white/10"
          onClick={() => setIsModalOpen(true)}
        >
          <Plus className="w-5 h-5" /> Nueva Categoría
        </button>
      </header>

      <div className="grid lg:grid-cols-2 gap-12">
        {groups.map(group => (
          <div key={group.id} className="space-y-6">
            <div className="flex items-center gap-3 px-2">
              <div className="p-2 bg-charcoal rounded-xl border border-white/5">
                <group.icon className="w-5 h-5 text-crimson" />
              </div>
              <h2 className="text-xl font-bold">{group.label}</h2>
            </div>

            <div className="grid gap-4">
              {categories.filter(c => c.group === group.id).map((cat, i) => {
                const CategoryIcon = IconMapper[cat.icon] || Tag;
                return (
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    key={cat.id} 
                    className="glass p-6 rounded-3xl border border-white/5 flex items-center justify-between hover:border-white/10 transition-all group"
                  >
                    <div className="flex items-center gap-4">
                      <div 
                        className="w-12 h-12 rounded-2xl flex items-center justify-center text-white"
                        style={{ backgroundColor: `${cat.color}20`, border: `1px solid ${cat.color}40` }}
                      >
                        <div style={{ color: cat.color }}>
                          <CategoryIcon className="w-6 h-6" />
                        </div>
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">{cat.name}</h3>
                        <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">{group.label}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => onDelete(cat.id)}
                        className="p-3 text-gray-500 hover:text-crimson transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <CategoryModal 
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onSave={onAdd}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
