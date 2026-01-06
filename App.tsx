
import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LandingPage } from './components/LandingPage';
import { AuthForm } from './components/AuthForm';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { TransactionsView } from './components/TransactionsView';
import { TransactionModal } from './components/TransactionModal';
import { CategoriesView } from './components/CategoriesView';
import { ProfileView } from './components/ProfileView';
import { User, Transaction, Category, View, Goals } from './types';
import { DEFAULT_CATEGORIES } from './constants';

const App: React.FC = () => {
  // 1. Initial State Loaders (Robust)
  const [accounts, setAccounts] = useState<User[]>(() => {
    try {
      const saved = localStorage.getItem('alyz_accounts');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [activeSession, setActiveSession] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem('alyz_active_session');
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  });
  
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [view, setView] = useState<View>('dashboard');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // User-specific data states
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [categories, setCategories] = useState<Category[]>(DEFAULT_CATEGORIES);
  const [goals, setGoals] = useState<Goals>({ income: 50000, savings: 20000 });

  // 2. Load User Data when Session changes
  useEffect(() => {
    if (activeSession) {
      const savedTxs = localStorage.getItem(`alyz_txs_${activeSession.id}`);
      const savedCats = localStorage.getItem(`alyz_cats_${activeSession.id}`);
      const savedGoals = localStorage.getItem(`alyz_goals_${activeSession.id}`);

      setTransactions(savedTxs ? JSON.parse(savedTxs) : []);
      setCategories(savedCats ? JSON.parse(savedCats) : DEFAULT_CATEGORIES);
      setGoals(savedGoals ? JSON.parse(savedGoals) : { income: 50000, savings: 20000 });
    }
  }, [activeSession?.id]);

  // 3. Centralized Persistence (The Source of Truth)
  useEffect(() => {
    localStorage.setItem('alyz_accounts', JSON.stringify(accounts));
  }, [accounts]);

  useEffect(() => {
    if (activeSession) {
      localStorage.setItem('alyz_active_session', JSON.stringify(activeSession));
    } else {
      localStorage.removeItem('alyz_active_session');
    }
  }, [activeSession]);

  useEffect(() => {
    if (activeSession) {
      localStorage.setItem(`alyz_txs_${activeSession.id}`, JSON.stringify(transactions));
    }
  }, [transactions, activeSession?.id]);

  useEffect(() => {
    if (activeSession) {
      localStorage.setItem(`alyz_cats_${activeSession.id}`, JSON.stringify(categories));
    }
  }, [categories, activeSession?.id]);

  useEffect(() => {
    if (activeSession) {
      localStorage.setItem(`alyz_goals_${activeSession.id}`, JSON.stringify(goals));
    }
  }, [goals, activeSession?.id]);

  // Handlers
  const handleRegister = (newUser: User) => {
    // We update accounts list first
    setAccounts(prev => {
      const exists = prev.find(a => a.email.toLowerCase() === newUser.email.toLowerCase());
      if (exists) return prev;
      return [...prev, newUser];
    });
    // Then we log in
    handleLogin(newUser);
  };

  const handleLogin = (user: User) => {
    setActiveSession(user);
    setIsAuthOpen(false);
    setView('dashboard');
  };

  const handleLogout = () => {
    setActiveSession(null);
    setIsAuthOpen(false);
    setView('dashboard');
  };

  const handleUpdateProfile = (data: Partial<User>) => {
    if (!activeSession) return;
    const updatedUser = { ...activeSession, ...data };
    
    // Update accounts list
    setAccounts(prev => prev.map(a => a.id === activeSession.id ? updatedUser : a));
    // Update active session
    setActiveSession(updatedUser);
  };

  // Auth Guard
  if (!activeSession && !isAuthOpen) {
    return <LandingPage onStart={() => setIsAuthOpen(true)} onLogin={() => setIsAuthOpen(true)} />;
  }

  if (isAuthOpen) {
    return (
      <AuthForm 
        onBack={() => setIsAuthOpen(false)} 
        onAuthSuccess={handleLogin}
        accounts={accounts} // App ensures this is always fresh from state
        onRegister={handleRegister}
      />
    );
  }

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-obsidian text-white font-sans mesh-bg">
      <Sidebar 
        activeView={view} 
        onViewChange={setView} 
        onLogout={handleLogout} 
        userName={activeSession?.name || ''} 
      />

      <main className="flex-1 lg:ml-72 p-6 lg:p-12 pb-24 lg:pb-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {view === 'dashboard' && (
              <Dashboard 
                transactions={transactions} 
                categories={categories} 
                goals={goals}
                onUpdateGoals={setGoals}
                companyName={activeSession?.companyName || ''} 
                onAddClick={() => setIsModalOpen(true)}
              />
            )}
            {view === 'transactions' && (
              <TransactionsView 
                transactions={transactions} 
                categories={categories} 
                onDelete={(id) => setTransactions(t => t.filter(x => x.id !== id))}
                onAddClick={() => setIsModalOpen(true)}
              />
            )}
            {view === 'categories' && (
              <CategoriesView 
                categories={categories} 
                onDelete={(id) => setCategories(c => c.filter(x => x.id !== id))}
                onAdd={(data) => setCategories(prev => [...prev, { ...data, id: crypto.randomUUID() }])}
              />
            )}
            {view === 'profile' && (
              <ProfileView 
                user={activeSession} 
                onUpdate={handleUpdateProfile} 
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <AnimatePresence>
        {isModalOpen && (
          <TransactionModal 
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onSave={(tx) => setTransactions(prev => [tx, ...prev])}
            categories={categories}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
