import React, { useMemo, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { formatCurrency } from '../../utils/helpers';

const AIAdvisor = ({ totals, balance, transactions, goals = [] }) => {
    const [currentTipIndex, setCurrentTipIndex] = useState(0);

    const tips = useMemo(() => {
        const generatedTips = [];

        // Condition 1: Empty State
        if (transactions.length === 0 && goals.length === 0) {
            return ["Welcome to ProBudget! Add your first transaction or goal to receive personalized AI financial insights."];
        }

        const income = totals.income || 0;
        const expenses = totals.expenses || 0;
        const savings = totals.savings || 0;

        // Condition 2: Deficit
        if (expenses > income && income > 0) {
            generatedTips.push(`Warning: Your expenses (${formatCurrency(expenses)}) exceed your income this month. Consider reviewing your recent activity to find areas to cut back.`);
        } 
        
        // Condition 3: Healthy Surplus
        if (income > 0 && (income - expenses - savings) > (income * 0.2)) {
            generatedTips.push(`Great job! You have a healthy surplus of ${formatCurrency(income - expenses - savings)}. Consider allocating more to your savings goals.`);
        }

        // Condition 4: High Savings Rate
        if (income > 0 && savings >= (income * 0.2)) {
            generatedTips.push("Excellent work! You are saving 20% or more of your income, which is highly recommended for long-term wealth building.");
        }

        // Condition 5: Goal Tracking
        if (goals.length > 0) {
            // Find the goal closest to completion (but not finished)
            const activeGoals = goals.filter(g => g.current < g.target);
            if (activeGoals.length > 0) {
                const closestGoal = activeGoals.sort((a, b) => (b.current / b.target) - (a.current / a.target))[0];
                const amountNeeded = closestGoal.target - closestGoal.current;
                generatedTips.push(`You are just ${formatCurrency(amountNeeded)} away from reaching your "${closestGoal.name}" goal. Keep it up!`);
            } else {
                generatedTips.push("Congratulations! You have achieved all your current financial goals. Time to set a new target!");
            }
        }

        // Condition 6: Default/Generic (if no other tips were generated but data exists)
        if (generatedTips.length === 0 && transactions.length > 0) {
            generatedTips.push("Your finances are looking stable. Remember to track every expense to maintain a crystal-clear picture of your cash flow.");
        }

        return generatedTips;
    }, [totals, transactions, goals]);

    // Automatically rotate tips every 8 seconds if there's more than one
    useEffect(() => {
        if (tips.length <= 1) return;
        const interval = setInterval(() => {
            setCurrentTipIndex(prev => (prev + 1) % tips.length);
        }, 8000);
        return () => clearInterval(interval);
    }, [tips.length]);

    return (
        <motion.div 
            className="ai-advisor-card glass-panel hover-lift"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
                background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(147, 51, 234, 0.1) 100%)',
                border: '1px solid rgba(59, 130, 246, 0.3)',
                padding: '1.25rem 1.5rem',
                marginBottom: '2rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1.25rem',
                position: 'relative',
                overflow: 'hidden'
            }}
        >
            {/* Background Sparkles / Glow */}
            <div style={{
                position: 'absolute', top: '-50%', right: '-10%', 
                width: '150px', height: '150px', 
                background: 'var(--accent-blue)', 
                filter: 'blur(60px)', opacity: 0.15, zIndex: 0
            }}></div>

            <div className="ai-icon" style={{
                width: '48px', height: '48px', borderRadius: '14px',
                background: 'linear-gradient(135deg, var(--accent-blue), #9333ea)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.4rem', color: 'white', flexShrink: 0, zIndex: 1,
                boxShadow: '0 8px 16px rgba(59, 130, 246, 0.3)'
            }}>
                <i className="fa-solid fa-robot"></i>
            </div>
            
            <div className="ai-content" style={{ flex: 1, zIndex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: '700', letterSpacing: '0.5px', background: 'linear-gradient(90deg, #60a5fa, #c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        AI Financial Advisor
                    </h3>
                    <div className="pulse-dot" style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', boxShadow: '0 0 8px #10b981', animation: 'pulseGlow 2s infinite' }}></div>
                </div>
                
                <div style={{ position: 'relative', minHeight: '24px' }}>
                    <AnimatePresence mode="wait">
                        <motion.p
                            key={currentTipIndex}
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -5 }}
                            transition={{ duration: 0.3 }}
                            style={{ margin: 0, color: 'var(--text-primary)', fontSize: '0.95rem', lineHeight: 1.5 }}
                        >
                            {tips[currentTipIndex]}
                        </motion.p>
                    </AnimatePresence>
                </div>
            </div>

            {tips.length > 1 && (
                <div style={{ display: 'flex', gap: '4px', position: 'absolute', bottom: '10px', right: '15px', zIndex: 1 }}>
                    {tips.map((_, i) => (
                        <div key={i} style={{
                            width: '6px', height: '6px', borderRadius: '50%',
                            background: i === currentTipIndex ? 'var(--accent-blue)' : 'rgba(255,255,255,0.2)',
                            transition: 'background 0.3s'
                        }}></div>
                    ))}
                </div>
            )}
        </motion.div>
    );
};

export default AIAdvisor;
