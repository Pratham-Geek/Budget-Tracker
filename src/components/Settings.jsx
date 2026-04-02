import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Settings = ({ settings, onUpdate }) => {
    const [activeTab, setActiveTab] = useState('profile');

    const colors = ['#3b82f6', '#facc15', '#10b981', '#ef4444', '#9333ea', '#06b6d4'];

    return (
        <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="settings-layout glass-panel"
        >
            <aside className="settings-nav">
                <button 
                    className={`s-nav-item ${activeTab === 'profile' ? 'active' : ''}`}
                    onClick={() => setActiveTab('profile')}
                >
                    <i className="fa-solid fa-user"></i> Profile
                </button>
                <button 
                    className={`s-nav-item ${activeTab === 'appearance' ? 'active' : ''}`}
                    onClick={() => setActiveTab('appearance')}
                >
                    <i className="fa-solid fa-palette"></i> Appearance
                </button>
            </aside>

            <div className="settings-content">
                {activeTab === 'profile' && (
                    <div className="settings-section active">
                        <h2>Profile Settings</h2>
                        <div className="setting-item">
                            <div className="profile-upload">
                                <img 
                                    src={`https://ui-avatars.com/api/?name=${settings.name}&background=ffd700&color=fff`} 
                                    className="avatar big" 
                                    alt="Profile" 
                                />
                                <button className="glass-button">Change Photo</button>
                            </div>
                        </div>
                        <div className="setting-item">
                            <div>
                                <h3>Display Name</h3>
                                <p className="text-secondary">Changes your dashboard greeting.</p>
                            </div>
                            <input 
                                type="text" 
                                className="glass-input" 
                                style={{ width: '250px' }}
                                value={settings.name}
                                onChange={(e) => onUpdate({ name: e.target.value })}
                            />
                        </div>
                        <div className="setting-item">
                            <div>
                                <h3>Email Address</h3>
                                <p className="text-secondary">Primary contact for notifications.</p>
                            </div>
                            <input 
                                type="email" 
                                className="glass-input" 
                                style={{ width: '250px' }}
                                value={settings.email}
                                onChange={(e) => onUpdate({ email: e.target.value })}
                            />
                        </div>
                    </div>
                )}

                {activeTab === 'appearance' && (
                    <div className="settings-section active">
                        <h2>Appearance Settings</h2>
                        <div className="setting-item">
                            <div>
                                <h3>Theme Mode</h3>
                                <p className="text-secondary">Switch between dark and light workspace.</p>
                            </div>
                            <div className="switch-ui">
                                <input 
                                    type="checkbox" 
                                    id="theme-toggle" 
                                    checked={settings.theme === 'light'}
                                    onChange={(e) => onUpdate({ theme: e.target.checked ? 'light' : 'dark' })}
                                />
                                <label htmlFor="theme-toggle"></label>
                            </div>
                        </div>
                        <div className="setting-item no-border">
                            <div>
                                <h3>Accent Color</h3>
                                <p className="text-secondary">Personalize your app's primary focus color.</p>
                                <div className="color-picker" style={{ marginTop: '1rem' }}>
                                    {colors.map(color => (
                                        <div 
                                            key={color}
                                            className={`color-dot ${settings.accentColor === color ? 'active' : ''}`}
                                            style={{ backgroundColor: color }}
                                            onClick={() => onUpdate({ accentColor: color })}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </motion.div>
    );
};

export default Settings;
