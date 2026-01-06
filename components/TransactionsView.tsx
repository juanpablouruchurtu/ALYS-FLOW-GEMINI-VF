
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Plus, Trash2, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';
import { Transaction, TransactionType, Category } from '../types';
import { formatCurrency } from '../constants';

interface TransactionsViewProps {
  transactions: Transaction[];
  categories: Category[];
  onDelete: (id: string) => void;
  onAddClick: () => void;
}

export const TransactionsView: React.FC<TransactionsViewProps> = ({ transactions, categories, onDelete, onAddClick }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'ALL' | TransactionType>('ALL');

  const filtered = transactions
    .filter(t => t.concept.toLowerCase().includes(searchTerm.toLowerCase()))
    .filter(t => filterType === 'ALL' || t.type === filterType)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const getCategoryName = (id: string) => categories.find(c => c.id === id)?.name || 'Sin categoría';

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Movimientos</h1>
          <p className="text-gray-500">Historial completo de tus finanzas</p>
        </div>
        <button 
          onClick={onAddClick}
          className="bg-crimson hover:bg-red-700 text-white px-6 py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 shadow-lg"
        >
          <Plus className="w-5 h-5" /> Nuevo Movimiento
        </button>
      </header>

      <div className="grid md:grid-cols-4 gap-4">
        <div className="md:col-span-2 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Buscar por concepto..."
            className="w-full bg-charcoal/50 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-white focus:border-white/20 outline-none"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="relative">
          <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
          <select 
            className="w-full bg-charcoal/50 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-white focus:border-white/20 outline-none appearance-none font-bold"
            value={filterType}
            onChange={e => setFilterType(e.target.value as any)}
          >
            <option value="ALL">Todos</option>
            <option value={TransactionType.INCOME}>Ingresos</option>
            <option value={TransactionType.EXPENSE}>Egresos</option>
          </select>
        </div>
        <div className="bg-charcoal/50 border border-white/5 rounded-2xl py-4 px-6 flex items-center justify-between">
           <span className="text-gray-500 text-xs font-bold uppercase">Total Items</span>
           <span className="font-mono font-bold">{filtered.length}</span>
        </div>
      </div>

      <div className="glass rounded-3xl border border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/5 text-gray-500 text-xs uppercase tracking-widest font-bold">
                <th className="px-8 py-6">Fecha</th>
                <th className="px-8 py-6">Concepto</th>
                <th className="px-8 py-6">Categoría</th>
                <th className="px-8 py-6 text-right">Monto</th>
                <th className="px-8 py-6 text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map((tx) => (
                <motion.tr 
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  key={tx.id} 
                  className="hover:bg-white/5 transition-colors group"
                >
                  <td className="px-8 py-6">
                    <div className="text-sm font-medium">{new Date(tx.date).toLocaleDateString('es-MX')}</div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      {tx.type === TransactionType.INCOME 
                        ? <ArrowUpCircle className="text-emerald w-5 h-5" /> 
                        : <ArrowDownCircle className="text-crimson w-5 h-5" />
                      }
                      <span className="font-semibold">{tx.concept}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="px-3 py-1 bg-charcoal rounded-full text-xs font-bold text-gray-400">
                      {getCategoryName(tx.categoryId)}
                    </span>
                  </td>
                  <td className={`px-8 py-6 text-right font-mono font-bold text-lg ${tx.type === TransactionType.INCOME ? 'text-emerald' : 'text-crimson'}`}>
                    {tx.type === TransactionType.INCOME ? '+' : '-'}{formatCurrency(tx.amount)}
                  </td>
                  <td className="px-8 py-6 text-center">
                    <button 
                      onClick={() => onDelete(tx.id)}
                      className="p-2 text-gray-500 hover:text-crimson transition-colors rounded-xl hover:bg-crimson/10"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </td>
                </motion.tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-8 py-20 text-center text-gray-500 italic">
                    No se encontraron movimientos
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
