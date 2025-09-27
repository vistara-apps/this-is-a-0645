import { useState } from 'react';
import { Crown, Check, Zap, Shield, BarChart3, Users, CreditCard, AlertCircle } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

interface SubscriptionPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  icon: any;
  popular?: boolean;
  current?: boolean;
}

const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: 'basic',
    name: 'Basic',
    price: '$29',
    period: 'month',
    description: 'Perfect for individual users getting started with DeFi insurance',
    features: [
      'Up to $50K coverage limit',
      '3 active policies',
      'Basic claims processing',
      'Email support',
      'Standard dashboard',
    ],
    icon: Shield,
  },
  {
    id: 'pro',
    name: 'Professional',
    price: '$99',
    period: 'month',
    description: 'Ideal for active DeFi users and small institutions',
    features: [
      'Up to $500K coverage limit',
      '15 active policies',
      'Priority claims processing',
      'Advanced analytics',
      '24/7 chat support',
      'API access (1000 calls/month)',
      'Risk assessment tools',
    ],
    icon: BarChart3,
    popular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: '$299',
    period: 'month',
    description: 'Complete solution for institutions and fund managers',
    features: [
      'Unlimited coverage',
      'Unlimited policies',
      'Instant claims processing',
      'Custom dashboard',
      'Dedicated account manager',
      'Unlimited API access',
      'Advanced risk modeling',
      'Multi-signature support',
      'Compliance reporting',
    ],
    icon: Crown,
  },
];

export function SubscriptionView() {
  const [currentPlan] = useState('basic');
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const { createSession } = usePaymentContext();

  const handleUpgrade = async (planId: string) => {
    try {
      await createSession();
      // Simulate subscription upgrade
      alert(`Successfully upgraded to ${subscriptionPlans.find(p => p.id === planId)?.name} plan!`);
      setShowUpgradeModal(false);
      setSelectedPlan(null);
    } catch (error) {
      console.error('Upgrade failed:', error);
      alert('Upgrade failed. Please connect your wallet and try again.');
    }
  };

  const openUpgradeModal = (planId: string) => {
    setSelectedPlan(planId);
    setShowUpgradeModal(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2">Subscription Plans</h1>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Choose the perfect plan for your DeFi insurance needs. Upgrade anytime to unlock more features and higher coverage limits.
        </p>
      </div>

      {/* Current Plan Status */}
      <div className="card-elevated">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center space-x-4 mb-4 sm:mb-0">
            <div className="p-3 bg-primary-50 rounded-lg">
              <Shield className="h-6 w-6 text-primary-600" />
            </div>
            <div>
              <h3 className="font-semibold text-text-primary">Current Plan: Basic</h3>
              <p className="text-text-secondary text-sm">Next billing: February 15, 2024</p>
            </div>
          </div>
          <div className="flex flex-col sm:items-end">
            <span className="text-2xl font-bold text-text-primary">$29</span>
            <span className="text-sm text-text-secondary">/month</span>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-border">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="text-text-secondary">Coverage Used</span>
              <div className="flex items-center space-x-2 mt-1">
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div className="bg-primary-500 h-2 rounded-full" style={{ width: '32%' }} />
                </div>
                <span className="text-text-primary font-medium">$16K / $50K</span>
              </div>
            </div>
            <div>
              <span className="text-text-secondary">Active Policies</span>
              <p className="font-medium text-text-primary">2 / 3</p>
            </div>
            <div>
              <span className="text-text-secondary">API Calls</span>
              <p className="font-medium text-text-primary">N/A</p>
            </div>
          </div>
        </div>
      </div>

      {/* Subscription Plans */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {subscriptionPlans.map((plan) => {
          const IconComponent = plan.icon;
          const isCurrent = plan.id === currentPlan;
          
          return (
            <div 
              key={plan.id} 
              className={`relative card hover:shadow-modal transition-all ${
                plan.popular ? 'ring-2 ring-primary-500' : ''
              } ${isCurrent ? 'bg-primary-50 border-primary-500' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              
              {isCurrent && (
                <div className="absolute -top-3 right-4">
                  <span className="bg-secondary-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
                    <Check className="h-3 w-3" />
                    <span>Current</span>
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <div className="p-3 bg-primary-50 rounded-lg inline-block mb-4">
                  <IconComponent className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-bold text-text-primary mb-2">{plan.name}</h3>
                <div className="mb-2">
                  <span className="text-3xl font-bold text-text-primary">{plan.price}</span>
                  <span className="text-text-secondary">/{plan.period}</span>
                </div>
                <p className="text-sm text-text-secondary">{plan.description}</p>
              </div>

              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <Check className="h-5 w-5 text-secondary-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-text-primary">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => isCurrent ? null : openUpgradeModal(plan.id)}
                disabled={isCurrent}
                className={`w-full py-3 px-4 rounded-md font-medium transition-colors ${
                  isCurrent
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : plan.popular
                    ? 'btn-primary'
                    : 'btn-outline'
                }`}
              >
                {isCurrent ? 'Current Plan' : 'Upgrade to ' + plan.name}
              </button>
            </div>
          );
        })}
      </div>

      {/* Usage Analytics */}
      <div className="card">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Usage Analytics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Policies Created', value: '8', trend: '+2 this month' },
            { label: 'Claims Submitted', value: '3', trend: '1 pending' },
            { label: 'Coverage Utilized', value: '32%', trend: '$16K of $50K' },
            { label: 'Savings vs Individual', value: '24%', trend: 'vs non-subscription' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-2xl font-bold text-text-primary mb-1">{stat.value}</div>
              <div className="text-sm font-medium text-text-secondary mb-1">{stat.label}</div>
              <div className="text-xs text-secondary-500">{stat.trend}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Billing History */}
      <div className="card">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Billing History</h3>
        <div className="space-y-4">
          {[
            { date: 'Jan 15, 2024', plan: 'Basic Plan', amount: '$29.00', status: 'Paid' },
            { date: 'Dec 15, 2023', plan: 'Basic Plan', amount: '$29.00', status: 'Paid' },
            { date: 'Nov 15, 2023', plan: 'Basic Plan', amount: '$29.00', status: 'Paid' },
          ].map((bill, index) => (
            <div key={index} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 bg-primary-50 rounded-md">
              <div className="flex items-center space-x-4 mb-2 sm:mb-0">
                <CreditCard className="h-5 w-5 text-primary-600" />
                <div>
                  <p className="font-medium text-text-primary">{bill.plan}</p>
                  <p className="text-sm text-text-secondary">{bill.date}</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <span className="font-semibold text-text-primary">{bill.amount}</span>
                <span className="text-xs font-medium text-secondary-500 bg-secondary-500/10 px-2 py-1 rounded-full">
                  {bill.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upgrade Modal */}
      {showUpgradeModal && selectedPlan && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg shadow-modal max-w-lg w-full">
            <div className="p-6">
              {(() => {
                const plan = subscriptionPlans.find(p => p.id === selectedPlan);
                if (!plan) return null;
                
                const IconComponent = plan.icon;
                return (
                  <>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-primary-50 rounded-md">
                          <IconComponent className="h-6 w-6 text-primary-600" />
                        </div>
                        <div>
                          <h2 className="text-xl font-bold text-text-primary">Upgrade to {plan.name}</h2>
                          <p className="text-text-secondary">{plan.price}/{plan.period}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => setShowUpgradeModal(false)}
                        className="text-text-secondary hover:text-text-primary"
                      >
                        ✕
                      </button>
                    </div>

                    <div className="space-y-4 mb-6">
                      <div className="bg-primary-50 p-4 rounded-md">
                        <h4 className="font-medium text-text-primary mb-2">You'll get access to:</h4>
                        <ul className="space-y-1">
                          {plan.features.slice(0, 5).map((feature, index) => (
                            <li key={index} className="flex items-center space-x-2 text-sm text-text-primary">
                              <Check className="h-4 w-4 text-secondary-500" />
                              <span>{feature}</span>
                            </li>
                          ))}
                          {plan.features.length > 5 && (
                            <li className="text-sm text-text-secondary">
                              + {plan.features.length - 5} more features
                            </li>
                          )}
                        </ul>
                      </div>

                      <div className="bg-yellow-50 p-4 rounded-md">
                        <div className="flex items-start space-x-3">
                          <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                          <div>
                            <h4 className="font-medium text-yellow-800 mb-1">Billing Information</h4>
                            <p className="text-sm text-yellow-700">
                              You'll be charged immediately and your billing cycle will reset. 
                              Your current plan benefits will be prorated.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <button
                        onClick={() => setShowUpgradeModal(false)}
                        className="flex-1 btn-outline"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => handleUpgrade(selectedPlan)}
                        className="flex-1 btn-primary"
                      >
                        Upgrade Now - {plan.price}
                      </button>
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}