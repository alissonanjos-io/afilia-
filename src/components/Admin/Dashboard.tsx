import React, { useState } from 'react';
import { PlusCircle, List, BarChart3 } from 'lucide-react';
import '../../styles/admin.css';

export const AdminDashboard: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'stats' | 'upload' | 'list'>('stats');

    return (
        <div className="admin-container">
            <header className="admin-header">
                <h2>Painel Admin</h2>
                <div className="glass" style={{ padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem' }}>
                    Admin
                </div>
            </header>

            <nav className="admin-nav">
                <button
                    className={`nav-item ${activeTab === 'stats' ? 'active' : ''}`}
                    onClick={() => setActiveTab('stats')}
                >
                    <BarChart3 size={18} />
                </button>
                <button
                    className={`nav-item ${activeTab === 'list' ? 'active' : ''}`}
                    onClick={() => setActiveTab('list')}
                >
                    <List size={18} />
                </button>
                <button
                    className={`nav-item ${activeTab === 'upload' ? 'active' : ''}`}
                    onClick={() => setActiveTab('upload')}
                >
                    <PlusCircle size={18} />
                </button>
            </nav>

            {activeTab === 'stats' && (
                <div className="stats-grid">
                    <div className="glass-card stat-card">
                        <span className="stat-value">124</span>
                        <span className="stat-label">Vídeos Total</span>
                    </div>
                    <div className="glass-card stat-card">
                        <span className="stat-value">8.2K</span>
                        <span className="stat-label">Downloads</span>
                    </div>
                    <div className="glass-card stat-card">
                        <span className="stat-value">R$ 420</span>
                        <span className="stat-label">MRR Estimado</span>
                    </div>
                    <div className="glass-card stat-card">
                        <span className="stat-value">15</span>
                        <span className="stat-label">Novos Hoje</span>
                    </div>
                </div>
            )}

            {activeTab === 'upload' && (
                <div className="glass-card video-form">
                    <h3>Novo Vídeo</h3>
                    <div className="form-group">
                        <label>Título do Vídeo</label>
                        <input type="text" placeholder="Ex: Limpeza de Pele Profunda" />
                    </div>
                    <div className="form-group">
                        <label>Nicho</label>
                        <select>
                            <option>Beleza</option>
                            <option>Decoração</option>
                            <option>Eletrônicos</option>
                            <option>Fitness</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Plataforma Origem</label>
                        <select>
                            <option>TikTok</option>
                            <option>Instagram</option>
                            <option>Kwai</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Arquivo de Vídeo</label>
                        <input type="file" accept="video/*" />
                    </div>
                    <button className="btn-primary">Publicar Vídeo</button>
                </div>
            )}

            {activeTab === 'list' && (
                <div className="glass-card">
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Lista de vídeos em breve...</p>
                </div>
            )}
        </div>
    );
};
