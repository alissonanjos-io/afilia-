import { useState } from 'react';
import { ViewportContainer } from './components/Layout/ViewportContainer';
import { ReelsFeed } from './components/Feed/ReelsFeed';
import { AdminDashboard } from './components/Admin/Dashboard';
import { AuthProvider } from './hooks/useAuth';
import './styles/index.css';

function AppContent() {
  const [view, setView] = useState<'feed' | 'admin'>('feed');

  return (
    <ViewportContainer>
      {view === 'feed' ? (
        <>
          <ReelsFeed />
          <button
            onClick={() => setView('admin')}
            className="glass"
            style={{
              position: 'absolute',
              top: 'var(--spacing-md)',
              right: 'var(--spacing-md)',
              padding: 'var(--spacing-sm) var(--spacing-md)',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.8rem',
              zIndex: 100
            }}
          >
            Admin
          </button>
        </>
      ) : (
        <>
          <AdminDashboard />
          <button
            onClick={() => setView('feed')}
            className="glass"
            style={{
              position: 'absolute',
              top: 'var(--spacing-md)',
              left: 'var(--spacing-md)',
              padding: 'var(--spacing-sm) var(--spacing-md)',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.8rem',
              zIndex: 100
            }}
          >
            Feed
          </button>
        </>
      )}
    </ViewportContainer>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}



export default App;
