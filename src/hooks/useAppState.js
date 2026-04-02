import { useState, useEffect, useMemo } from 'react';
import axios from 'axios';

const API_BASE = 'http://localhost:3001/api';

const DEFAULT_SETTINGS = {
    name: 'Mayank',
    email: 'mayank@example.com',
    currency: 'INR',
    theme: 'dark',
    accentColor: '#3b82f6',
    categories: ['Housing', 'Food', 'Transport', 'Entertainment', 'Shopping', 'Healthcare']
};

const load = (key, fallback) => {
    try {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : null;
    } catch { return null; }
};

const save = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
};

export const useAppState = (userEmail) => {
    const storageKey = `pb_data_${userEmail}`;
    
    // Initialize state
    const [transactions, setTransactions] = useState([]);
    const [goals, setGoals] = useState([]);
    const [settings, setSettings] = useState(DEFAULT_SETTINGS);
    const [isLoaded, setIsLoaded] = useState(false);

    // Initial Load
    useEffect(() => {
        if (!userEmail) return;
        
        const localData = load(storageKey);
        
        if (localData) {
            setTransactions(localData.transactions || []);
            setGoals(localData.goals || []);
            setSettings(prev => ({ ...prev, ...localData.settings }));
        } else {
            // New user! Start with clean slate
            setTransactions([]);
            setGoals([]);
            setSettings({
                ...DEFAULT_SETTINGS,
                name: userEmail.split('@')[0],
                email: userEmail
            });
        }
        setIsLoaded(true);
    }, [userEmail, storageKey]);

    // Persist to localStorage whenever state changes
    useEffect(() => {
        if (!isLoaded || !userEmail) return;
        save(storageKey, { transactions, goals, settings });
        
        // Apply theme/accent globals
        document.body.className = settings.theme === 'light' ? 'light-theme' : '';
        document.documentElement.style.setProperty('--accent-blue', settings.accentColor || '#3b82f6');
    }, [transactions, goals, settings, isLoaded, userEmail, storageKey]);

    // Computed Values
    const totals = useMemo(() => {
        return transactions.reduce((acc, t) => {
            const amount = parseFloat(t.amount) || 0;
            if (t.type === 'income') acc.income += amount;
            else if (t.type === 'expenses') acc.expenses += amount;
            else if (t.type === 'savings') acc.savings += amount;
            return acc;
        }, { income: 0, expenses: 0, savings: 0 });
    }, [transactions]);

    const balance = totals.income - totals.expenses - totals.savings;

    // Actions
    const addTransaction = (t) => setTransactions(prev => [{ ...t, id: Date.now() }, ...prev]);
    const deleteTransaction = (id) => setTransactions(prev => prev.filter(t => t.id !== id));
    const updateSettings = (newS) => setSettings(prev => ({ ...prev, ...newS }));
    const addGoal = (g) => setGoals(prev => [...prev, { ...g, id: Date.now(), current: 0 }]);

    return { transactions, goals, settings, totals, balance, addTransaction, deleteTransaction, updateSettings, addGoal };
};
