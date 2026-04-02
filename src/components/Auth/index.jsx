import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Auth = ({ onLogin }) => {
    const [view, setView] = useState('login'); // login, signup, google
    const [loading, setLoading] = useState(false);

    const handleLogin = (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const email = formData.get('email');
        const name = formData.get('name') || email.split('@')[0];
        
        setLoading(true);
        setTimeout(() => {
            onLogin({ email, name });
            setLoading(false);
        }, 1500);
    };

    return (
        <div className="auth-wrapper">
            <div className="auth-bg-blobs">
                <div className="blob blob-1"></div>
                <div className="blob blob-2"></div>
                <div className="blob blob-3"></div>
            </div>

            <AnimatePresence mode="wait">
                {view === 'login' && (
                    <motion.div 
                        key="login"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="auth-card"
                    >
                        <h1>Welcome Back</h1>
                        <p className="text-secondary">Please sign in to continue</p>
                        
                        <form className="auth-form" onSubmit={handleLogin}>
                            <div className="form-group" style={{ textAlign: 'left', marginTop: '1.5rem' }}>
                                <input type="email" name="email" placeholder="Email Address" className="glass-input" required />
                            </div>
                            <div className="form-group" style={{ textAlign: 'left', marginTop: '1rem' }}>
                                <input type="password" name="password" placeholder="Password" className="glass-input" required />
                            </div>
                            <button type="submit" className="btn-primary glass-button glow-button" style={{ width: '100%' }}>
                                {loading ? 'Signing In...' : 'Sign In'}
                            </button>
                        </form>

                        <div className="auth-divider" style={{ margin: '1.5rem 0' }}>
                            <span>OR</span>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button className="glass-button" style={{ flex: 1 }} onClick={() => setView('google')}>
                                <i className="fa-brands fa-google"></i> Google
                            </button>
                            <button className="glass-button" style={{ flex: 1 }}>
                                <i className="fa-brands fa-apple"></i> Apple
                            </button>
                        </div>

                        <p style={{ marginTop: '1.5rem' }}>
                            Don't have an account? <button className="btn-text" onClick={() => setView('signup')}>Sign Up</button>
                        </p>
                    </motion.div>
                )}

                {view === 'google' && (
                    <motion.div 
                        key="google"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="auth-card"
                    >
                        <i className="fa-brands fa-google" style={{ fontSize: '2.5rem', color: '#4285F4', marginBottom: '1rem' }}></i>
                        <h2>Choose an account</h2>
                        <p className="text-secondary">to continue to ProBudget</p>
                        
                        <div style={{ marginTop: '1.5rem' }}>
                            {[
                                { name: 'Mayank', email: 'mayank@personal.com', img: 'M' },
                                { name: 'Mayank Workspace', email: 'mayank@work.com', img: 'W' }
                            ].map(acc => (
                                <button key={acc.email} className="glass-button" style={{ width: '100%', justifyContent: 'flex-start', padding: '1rem', marginBottom: '0.75rem' }} onClick={handleLogin}>
                                    <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#3b82f6', display: 'flex', alignItems: 'center', justifyCenter: 'center', fontSize: '0.8rem', fontWeight: 'bold' }}>{acc.img}</div>
                                    <div style={{ textAlign: 'left', marginLeft: '1rem' }}>
                                        <div style={{ fontSize: '0.9rem', fontWeight: '500' }}>{acc.name}</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{acc.email}</div>
                                    </div>
                                </button>
                            ))}
                            <button className="btn-text" style={{ marginTop: '0.5rem' }} onClick={() => setView('login')}>Use another account</button>
                        </div>
                    </motion.div>
                )}

                {view === 'signup' && (
                    <motion.div 
                        key="signup"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="auth-card"
                    >
                        <h1>Create Account</h1>
                        <p className="text-secondary">Join ProBudget today</p>
                        
                        <form className="auth-form" onSubmit={handleLogin}>
                             <div className="form-group" style={{ textAlign: 'left', marginTop: '1.5rem' }}>
                                <input type="text" name="name" placeholder="Full Name" className="glass-input" required />
                            </div>
                            <div className="form-group" style={{ textAlign: 'left', marginTop: '1rem' }}>
                                <input type="email" name="email" placeholder="Email Address" className="glass-input" required />
                            </div>
                            <div className="form-group" style={{ textAlign: 'left', marginTop: '1rem' }}>
                                <input type="password" name="password" placeholder="Password" className="glass-input" required />
                            </div>
                            <button type="submit" className="btn-primary glass-button glow-button" style={{ width: '100%' }}>
                                Create Account
                            </button>
                        </form>

                        <p style={{ marginTop: '1.5rem' }}>
                            Already have an account? <button className="btn-text" onClick={() => setView('login')}>Sign In</button>
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Auth;
