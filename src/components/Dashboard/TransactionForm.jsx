import React, { useState } from 'react';
import { motion } from 'framer-motion';

const TransactionForm = ({ onAdd }) => {
    const [formData, setFormData] = useState({
        desc: '',
        amount: '',
        type: 'expenses',
        category: 'Food',
        date: new Date().toISOString().split('T')[0],
    });

    const categories = ['Housing', 'Food', 'Transport', 'Entertainment', 'Shopping', 'Healthcare', 'Other'];

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.desc || !formData.amount) return;
        onAdd(formData);
        setFormData(prev => ({ ...prev, desc: '', amount: '' }));
    };

    const set = (key, val) => setFormData(prev => ({ ...prev, [key]: val }));

    return (
        <form onSubmit={handleSubmit} className="transaction-form">
            <div className="form-group">
                <label>Description *</label>
                <input
                    type="text"
                    className="glass-input"
                    value={formData.desc}
                    onChange={e => set('desc', e.target.value)}
                    placeholder="e.g. Rent, Groceries"
                    required
                />
            </div>
            <div className="form-row">
                <div className="form-group half">
                    <label>Amount *</label>
                    <input
                        type="number"
                        className="glass-input"
                        value={formData.amount}
                        onChange={e => set('amount', e.target.value)}
                        placeholder="₹0"
                        required
                    />
                </div>
                <div className="form-group half">
                    <label>Type *</label>
                    <select className="glass-input" value={formData.type} onChange={e => set('type', e.target.value)}>
                        <option value="income">Income</option>
                        <option value="expenses">Expense</option>
                        <option value="savings">Savings</option>
                    </select>
                </div>
            </div>
            <div className="form-row">
                <div className="form-group half">
                    <label>Date *</label>
                    <input
                        type="date"
                        className="glass-input"
                        value={formData.date}
                        onChange={e => set('date', e.target.value)}
                        required
                    />
                </div>
                <div className="form-group half">
                    <label>Category</label>
                    <select className="glass-input" value={formData.category} onChange={e => set('category', e.target.value)}>
                        {categories.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                </div>
            </div>
            <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary glass-button glow-button"
                style={{ width: '100%', marginTop: '0.5rem' }}
            >
                <i className="fa-solid fa-plus"></i> Add Entry
            </motion.button>
        </form>
    );
};

export default TransactionForm;
