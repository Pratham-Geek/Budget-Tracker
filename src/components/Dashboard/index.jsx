import React from 'react';
import { motion } from 'framer-motion';
import { formatCurrency } from '../../utils/helpers';
import BudgetChart from './BudgetChart';
import TransactionForm from './TransactionForm';
import RecentActivity from './RecentActivity';
import AIAdvisor from './AIAdvisor';

const Dashboard = ({ totals, balance, transactions, goals = [], onAddTransaction }) => {
    const cards = [
        { id: 'balance', label: 'Total Balance', value: balance, icon: 'fa-building-columns', highlight: true },
        { id: 'income', label: 'Total Income', value: totals.income, icon: 'fa-arrow-trend-up', cls: 'text-blue' },
        { id: 'expenses', label: 'Total Expenses', value: totals.expenses, icon: 'fa-arrow-trend-down', cls: 'text-yellow' },
        { id: 'savings', label: 'Total Savings', value: totals.savings, icon: 'fa-piggy-bank', cls: 'text-blue' }
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >
            <AIAdvisor totals={totals} balance={balance} transactions={transactions} goals={goals} />

            <section className="summary-cards">
                {cards.map((card, i) => (
                    <motion.div
                        key={card.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className={`card glass-panel hover-lift ${card.highlight ? 'highlight-blue' : ''}`}
                    >
                        <div className="card-header">
                            <h3>{card.label}</h3>
                            <i className={`fa-solid ${card.icon} ${card.cls || ''}`}></i>
                        </div>
                        <div className="card-body">
                            <h2>{formatCurrency(card.value)}</h2>
                            {card.id === 'balance' && (
                                <>
                                    <p className="trend positive">
                                        <i className="fa-solid fa-arrow-up"></i> Live Balance
                                    </p>
                                    <div className="progress-container">
                                        <div
                                            className="progress-bar"
                                            style={{ width: `${Math.min(totals.income > 0 ? (totals.expenses / totals.income) * 100 : 0, 100)}%` }}
                                        ></div>
                                    </div>
                                </>
                            )}
                        </div>
                    </motion.div>
                ))}
            </section>

            <div className="content-grid">
                <section className="chart-section glass-panel">
                    <div className="section-header">
                        <h2>Budget Overview</h2>
                        <div className="chart-legend">
                            <span className="dot bg-blue"></span> Income
                            <span className="dot bg-yellow"></span> Expenses
                            <span className="dot bg-light-blue"></span> Savings
                        </div>
                    </div>
                    <div className="chart-container">
                        <BudgetChart totals={totals} balance={balance} />
                    </div>
                </section>

                <section className="transaction-section glass-panel hover-lift">
                    <div className="section-header">
                        <h2>Add Entry</h2>
                    </div>
                    <TransactionForm onAdd={onAddTransaction} />
                </section>

                <section className="recent-activity-section glass-panel" style={{ gridColumn: '1 / -1' }}>
                    <div className="section-header">
                        <h2>Recent Activity</h2>
                    </div>
                    <RecentActivity transactions={transactions.slice(0, 5)} />
                </section>
            </div>
        </motion.div>
    );
};

export default Dashboard;
