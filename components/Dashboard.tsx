
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend 
} from 'recharts';
import { Wallet, TrendingUp, TrendingDown, Calendar, Plus, Target, CheckCircle2, Pencil } from 'lucide-react';
import { Transaction, TransactionType, Category, Goals } from '../types';
import { formatCurrency, formatCurrencyCompact, MONTHS_2026, COLORS } from '../constants';

interface DashboardProps {
  transactions: Transaction[];
  categories: Category[];
  goals: Goals;
  onUpdateGoals: (goals: Goals) => void;
  companyName: string;
  onAddClick: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ transactions, categories, goals, onUpdateGoals, companyName, onAddClick }) => {
  const [isEditingGoals, setIsEditingGoals] = useState(false);
  const [tempGoals, setTempGoals] = useState(goals);

  const totalIncome = transactions
    .filter(t => t.type === TransactionType.INCOME)
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === TransactionType.EXPENSE)
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpenses;

  // Process data for charts
  const chartData = MONTHS_2026.map((month) => {
    const monthIndex = MONTHS_2026.indexOf(month);
    const monthTxs = transactions.filter(t => {
      const d = new Date(t.date);
      return d.getMonth() === monthIndex && d.getFullYear() === 2026;
    });

    return {
      name: month,
      ingresos: monthTxs.filter(t => t.type === TransactionType.INCOME).reduce((s, t) => s + t.amount, 0),
      egresos: monthTxs.filter(t => t.type === TransactionType.EXPENSE).reduce((s, t) => s + t.amount, 0),
    };
  });

  const expenseByCategory = categories.map(cat => {
    const amount = transactions
      .filter(t => t.type === TransactionType.EXPENSE && t.categoryId === cat.id)
      .reduce((sum, t) => sum + t.amount, 0);
    return { name: cat.name, value: amount, color: cat.color };
  }).filter(item => item.value > 0);

  const stats = [
    { label: 'Balance Total', value: balance, icon: Wallet, color: 'text-white', trend: 'Global' },
    { label: 'Ingresos Totales', value: totalIncome, icon: TrendingUp, color: 'text-emerald', trend: '+12%' },
    { label: 'Egresos Totales', value: totalExpenses, icon: TrendingDown, color: 'text-crimson', trend: '-5%' },
  ];

  const incomeProgress = Math.min((totalIncome / goals.income) * 100, 100) || 0;
  const savingsProgress = Math.min((balance / goals.savings) * 100, 100) || 0;

  const handleSaveGoals = () => {
    onUpdateGoals(tempGoals);
    setIsEditingGoals(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Bienvenido a {companyName}</h1>
          <p className="text-gray-500">ALYZ Flow • Control de Capital</p>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={onAddClick}
            className="flex items-center gap-2 bg-crimson hover:bg-red-700 text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-[0_10px_30px_rgba(207,32,46,0.3)]"
          >
            <Plus className="w-5 h-5" /> Movimiento
          </button>
          <div className="hidden md:flex items-center gap-3 bg-charcoal/50 border border-white/5 p-2 rounded-2xl">
            <div className="bg-crimson p-2 rounded-xl">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <span className="font-mono text-sm font-bold pr-4">ENE - DIC 2026</span>
          </div>
        </div>
      </header>

      <div className="grid md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass p-8 rounded-3xl border border-white/5 relative overflow-hidden group"
          >
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-2xl bg-charcoal border border-white/5 ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">{stat.trend}</span>
              </div>
              <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
              <h2 className={`text-3xl font-mono font-bold ${stat.color}`}>
                {formatCurrency(stat.value)}
              </h2>
            </div>
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
               <stat.icon className="w-24 h-24" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Goals vs Reality Section */}
      <div className="glass p-8 rounded-3xl border border-white/5 space-y-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-crimson/10 rounded-xl">
              <Target className="w-6 h-6 text-crimson" />
            </div>
            <h3 className="text-xl font-bold">Mis Metas 2026</h3>
          </div>
          <button 
            onClick={() => isEditingGoals ? handleSaveGoals() : setIsEditingGoals(true)}
            className="flex items-center gap-2 px-4 py-2 bg-charcoal/50 rounded-xl hover:bg-white/5 transition-all text-sm font-bold border border-white/5"
          >
            {isEditingGoals ? <CheckCircle2 className="w-4 h-4 text-emerald" /> : <Pencil className="w-4 h-4" />}
            {isEditingGoals ? 'Guardar' : 'Editar Metas'}
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Income Goal */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <div>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Meta de Ingresos</p>
                {isEditingGoals ? (
                  <input 
                    type="number"
                    value={tempGoals.income}
                    onChange={(e) => setTempGoals({...tempGoals, income: Number(e.target.value)})}
                    className="bg-charcoal border border-white/10 rounded-lg px-2 py-1 text-white font-mono outline-none focus:border-crimson"
                  />
                ) : (
                  <h4 className="text-2xl font-mono font-bold text-white">{formatCurrency(goals.income)}</h4>
                )}
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Actual</p>
                <h4 className="text-lg font-mono text-emerald">{formatCurrency(totalIncome)}</h4>
              </div>
            </div>
            <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${incomeProgress}%` }}
                className="h-full bg-emerald shadow-[0_0_15px_rgba(0,223,129,0.3)]"
              />
            </div>
            <p className="text-xs text-right text-gray-400 font-bold">{incomeProgress.toFixed(1)}% completado</p>
          </div>

          {/* Savings Goal */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <div>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Meta de Ahorro</p>
                {isEditingGoals ? (
                  <input 
                    type="number"
                    value={tempGoals.savings}
                    onChange={(e) => setTempGoals({...tempGoals, savings: Number(e.target.value)})}
                    className="bg-charcoal border border-white/10 rounded-lg px-2 py-1 text-white font-mono outline-none focus:border-crimson"
                  />
                ) : (
                  <h4 className="text-2xl font-mono font-bold text-white">{formatCurrency(goals.savings)}</h4>
                )}
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Ahorro Actual</p>
                <h4 className="text-lg font-mono text-crimson">{formatCurrency(balance)}</h4>
              </div>
            </div>
            <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${savingsProgress}%` }}
                className="h-full bg-crimson shadow-[0_0_15px_rgba(207,32,46,0.3)]"
              />
            </div>
            <p className="text-xs text-right text-gray-400 font-bold">{savingsProgress.toFixed(1)}% de la meta alcanzado</p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass p-8 rounded-3xl border border-white/5">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold">Crecimiento Mensual</h3>
            <div className="flex gap-4 text-xs font-bold">
              <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-emerald" /> INGRESOS</div>
              <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-crimson" /> EGRESOS</div>
            </div>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#6B7280', fontSize: 11 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#6B7280', fontSize: 11 }}
                  tickFormatter={(val) => formatCurrencyCompact(val)}
                />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  formatter={(value: number) => formatCurrency(value)}
                  contentStyle={{ 
                    backgroundColor: '#1F1F23', 
                    borderRadius: '16px', 
                    border: '1px solid rgba(255,255,255,0.1)',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
                  }}
                  itemStyle={{ fontFamily: 'Roboto Mono', fontSize: '12px', color: '#FFFFFF' }}
                  labelStyle={{ color: '#FFFFFF', fontWeight: 'bold', marginBottom: '4px' }}
                />
                <Bar 
                  dataKey="ingresos" 
                  fill={COLORS.emerald} 
                  radius={[4, 4, 0, 0]} 
                  animationDuration={1500}
                />
                <Bar 
                  dataKey="egresos" 
                  fill={COLORS.crimson} 
                  radius={[4, 4, 0, 0]} 
                  animationDuration={1500}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass p-8 rounded-3xl border border-white/5">
          <h3 className="text-xl font-bold mb-8">Distribución de Gastos</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={expenseByCategory}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {expenseByCategory.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: number) => formatCurrency(value)}
                  contentStyle={{ 
                    backgroundColor: '#1F1F23', 
                    borderRadius: '16px', 
                    border: '1px solid rgba(255,255,255,0.1)',
                  }}
                  itemStyle={{ color: '#FFFFFF', fontSize: '12px' }}
                  labelStyle={{ color: '#FFFFFF', fontWeight: 'bold' }}
                />
                <Legend 
                  verticalAlign="bottom" 
                  align="center"
                  iconType="circle"
                  wrapperStyle={{ paddingTop: '20px' }}
                  formatter={(value) => <span className="text-gray-400 text-xs font-bold uppercase">{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
