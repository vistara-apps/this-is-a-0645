import { useState } from 'react';
import { AppShell } from './components/AppShell';
import { Dashboard } from './components/Dashboard';
import { PoliciesView } from './components/PoliciesView';
import { UnderwritingView } from './components/UnderwritingView';
import { ClaimsView } from './components/ClaimsView';
import { SubscriptionView } from './components/SubscriptionView';

type View = 'dashboard' | 'policies' | 'underwriting' | 'claims' | 'subscription';

function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentView} />;
      case 'policies':
        return <PoliciesView />;
      case 'underwriting':
        return <UnderwritingView />;
      case 'claims':
        return <ClaimsView />;
      case 'subscription':
        return <SubscriptionView />;
      default:
        return <Dashboard onNavigate={setCurrentView} />;
    }
  };

  return (
    <AppShell currentView={currentView} onNavigate={setCurrentView}>
      {renderView()}
    </AppShell>
  );
}

export default App;