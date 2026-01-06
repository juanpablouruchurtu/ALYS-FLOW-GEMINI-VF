
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Calendar, Tag, FileText, DollarSign } from 'lucide-react';
import { TransactionType, Category } from '../types';

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (tx: any) => void;
  categories: Category[];
}

export const TransactionModal: React.FC<TransactionModalProps> = ({ isOpen, onClose, onSave, categories }) => {
  const today = new Date().toISOString().split('T')[0];
  
  const [formData, setFormData] = useState({
    amount: '',
    concept: '',
    date: today,
    type: TransactionType.EXPENSE,
    categoryId: categories[0]?.id || ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.amount || !formData.concept || !formData.categoryId) return;
    
    onSave({
      ...formData,
      amount: parseFloat(formData.amount),
      id: crypto.randomUUID()
    });
    onClose();
    // Reset
    setFormData({
      amount: '',
      concept: '',
      date: today,
      type: TransactionType.EXPENSE,
      categoryId: categories[0]?.id || ''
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
        className="glass w-full max-w-lg rounded-3xl border border-white/10 overflow-hidden relative z-10"
      >
        <div className="flex items-center justify-between p-8 border-b border-white/5">
          <h2 className="text-2xl font-bold">Nuevo Movimiento</h2>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
            <X className="w-6 h-6 text-gray-400" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="flex bg-charcoal/50 p-1 rounded-2xl">
            <button 
              type="button"
              onClick={() => setFormData({...formData, type: TransactionType.INCOME})}
              className={`flex-1 py-3 rounded-xl transition-all font-bold ${formData.type === TransactionType.INCOME ? 'bg-emerald text-white' : 'text-gray-500'}`}
            >
              Ingreso
            </button>
            <button 
              type="button"
              onClick={() => setFormData({...formData, type: TransactionType.EXPENSE})}
              className={`flex-1 py-3 rounded-xl transition-all font-bold ${formData.type === TransactionType.EXPENSE ? 'bg-crimson text-white' : 'text-gray-500'}`}
            >
              Egreso
            </button>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">Monto (MXN)</label>
              <div className="relative">
                <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input 
                  type="number" 
                  step="0.01"
                  className="w-full bg-charcoal/50 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-white font-mono focus:border-white/20 outline-none"
                  placeholder="0.00"
                  value={formData.amount}
                  onChange={e => setFormData({...formData, amount: e.target.value})}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">Fecha</label>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input 
                  type="date" 
                  className="w-full bg-charcoal/50 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-white focus:border-white/20 outline-none"
                  value={formData.date}
                  onChange={e => setFormData({...formData, date: e.target.value})}
                  required
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">Concepto</label>
            <div className="relative">
              <FileText className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                className="w-full bg-charcoal/50 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-white focus:border-white/20 outline-none"
                placeholder="Ej. Pago de Alquiler"
                value={formData.concept}
                onChange={e => setFormData({...formData, concept: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">Categoría</label>
            <div className="relative">
              <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select 
                className="w-full bg-charcoal/50 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-white focus:border-white/20 outline-none appearance-none"
                value={formData.categoryId}
                onChange={e => setFormData({...formData, categoryId: e.target.value})}
                required
              >
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-crimson hover:bg-red-700 text-white font-bold py-5 rounded-2xl transition-all shadow-[0_10px_30px_rgba(207,32,46,0.3)] flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" /> Guardar Movimiento
          </button>
        </form>
      </motion.div>
    </div>
  );
};
