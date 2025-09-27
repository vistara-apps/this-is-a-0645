import { ReactNode } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Shield, BarChart3, FileText, Users, CreditCard, Menu, X } from 'lucide-react';
import { useState } from 'react';

type View = 'dashboard' | 'policies' | 'underwriting' | 'claims' | 'subscription';

interface AppShellProps {
  children: ReactNode;
  currentView: View;
  onNavigate: (view: View) => void;
}

export function AppShell({ children, currentView, onNavigate }: AppShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'dashboard' as View, label: 'Dashboard', icon: BarChart3 },
    { id: 'policies' as View, label: 'Policies', icon: FileText },
    { id: 'underwriting' as View, label: 'Underwriting', icon: Users },
    { id: 'claims' as View, label: 'Claims', icon: Shield },
    { id: 'subscription' as View, label: 'Subscription', icon: CreditCard },
  ];

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <Shield className="h-8 w-8 text-primary-500" />
              <div>
                <h1 className="text-xl font-bold text-text-primary">PolyGuard</h1>
                <p className="text-xs text-text-secondary hidden sm:block">Cross-chain Insurance</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      currentView === item.id
                        ? 'bg-primary-50 text-primary-600'
                        : 'text-text-secondary hover:text-text-primary hover:bg-primary-50'
                    }`}
                  >
                    <IconComponent className="h-4 w-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Wallet Connect */}
            <div className="flex items-center space-x-4">
              <ConnectButton />
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-md text-text-secondary hover:text-text-primary hover:bg-primary-50"
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-surface border-t border-border">
            <nav className="px-4 py-2 space-y-1">
              {navItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onNavigate(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center space-x-3 w-full px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      currentView === item.id
                        ? 'bg-primary-50 text-primary-600'
                        : 'text-text-secondary hover:text-text-primary hover:bg-primary-50'
                    }`}
                  >
                    <IconComponent className="h-4 w-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {children}
      </main>
    </div>
  );
}