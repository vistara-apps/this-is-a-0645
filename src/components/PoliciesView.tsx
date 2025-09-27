import { useState } from 'react';
import { Search, Filter, Shield, ExternalLink, Clock, CheckCircle } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

interface Policy {
  id: string;
  name: string;
  protocol: string;
  chain: string;
  coverage: string;
  premium: string;
  duration: string;
  risk: 'Low' | 'Medium' | 'High';
  underwriter: string;
  apy: string;
  status: 'Active' | 'Available' | 'Expired';
}

const mockPolicies: Policy[] = [
  {
    id: '1',
    name: 'Uniswap V3 Pool Protection',
    protocol: 'Uniswap V3',
    chain: 'Ethereum',
    coverage: '$10,000',
    premium: '$120',
    duration: '90 days',
    risk: 'Low',
    underwriter: 'Nexus Mutual',
    apy: '4.8%',
    status: 'Available',
  },
  {
    id: '2',
    name: 'Aave V3 Lending Pool',
    protocol: 'Aave V3',
    chain: 'Polygon',
    coverage: '$25,000',
    premium: '$350',
    duration: '180 days',
    risk: 'Medium',
    underwriter: 'InsurAce',
    apy: '7.2%',
    status: 'Active',
  },
  {
    id: '3',
    name: 'Compound III Coverage',
    protocol: 'Compound',
    chain: 'Arbitrum',
    coverage: '$5,000',
    premium: '$85',
    duration: '60 days',
    risk: 'Low',
    underwriter: 'Armor Protocol',
    apy: '5.1%',
    status: 'Available',
  },
  {
    id: '4',
    name: 'Curve Pool Insurance',
    protocol: 'Curve',
    chain: 'Optimism',
    coverage: '$15,000',
    premium: '$280',
    duration: '120 days',
    risk: 'Medium',
    underwriter: 'Risk Harbor',
    apy: '9.3%',
    status: 'Available',
  },
  {
    id: '5',
    name: 'Balancer V2 Protection',
    protocol: 'Balancer',
    chain: 'Ethereum',
    coverage: '$8,000',
    premium: '$150',
    duration: '90 days',
    risk: 'High',
    underwriter: 'Nexus Mutual',
    apy: '12.5%',
    status: 'Expired',
  },
];

export function PoliciesView() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterChain, setFilterChain] = useState('');
  const [filterRisk, setFilterRisk] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [selectedPolicy, setSelectedPolicy] = useState<Policy | null>(null);
  const { createSession } = usePaymentContext();

  const filteredPolicies = mockPolicies.filter(policy => {
    const matchesSearch = policy.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         policy.protocol.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesChain = !filterChain || policy.chain === filterChain;
    const matchesRisk = !filterRisk || policy.risk === filterRisk;
    const matchesStatus = !filterStatus || policy.status === filterStatus;
    
    return matchesSearch && matchesChain && matchesRisk && matchesStatus;
  });

  const handlePurchasePolicy = async (policy: Policy) => {
    try {
      await createSession();
      // Simulate policy purchase success
      alert(`Successfully purchased ${policy.name} for ${policy.premium}!`);
      setSelectedPolicy(null);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please connect your wallet and try again.');
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Low': return 'text-secondary-500 bg-secondary-500/10';
      case 'Medium': return 'text-yellow-600 bg-yellow-600/10';
      case 'High': return 'text-accent-500 bg-accent-500/10';
      default: return 'text-text-secondary bg-gray-100';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'text-secondary-500 bg-secondary-500/10';
      case 'Available': return 'text-primary-600 bg-primary-500/10';
      case 'Expired': return 'text-text-secondary bg-gray-100';
      default: return 'text-text-secondary bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Active': return CheckCircle;
      case 'Available': return Shield;
      case 'Expired': return Clock;
      default: return Shield;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2">Insurance Policies</h1>
        <p className="text-text-secondary">Browse and purchase smart contract insurance across multiple chains</p>
      </div>

      {/* Search and Filters */}
      <div className="card">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-text-secondary" />
            <input
              type="text"
              placeholder="Search policies or protocols..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-3">
            <select
              value={filterChain}
              onChange={(e) => setFilterChain(e.target.value)}
              className="px-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none bg-surface"
            >
              <option value="">All Chains</option>
              <option value="Ethereum">Ethereum</option>
              <option value="Polygon">Polygon</option>
              <option value="Arbitrum">Arbitrum</option>
              <option value="Optimism">Optimism</option>
              <option value="Base">Base</option>
            </select>

            <select
              value={filterRisk}
              onChange={(e) => setFilterRisk(e.target.value)}
              className="px-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none bg-surface"
            >
              <option value="">All Risk Levels</option>
              <option value="Low">Low Risk</option>
              <option value="Medium">Medium Risk</option>
              <option value="High">High Risk</option>
            </select>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none bg-surface"
            >
              <option value="">All Status</option>
              <option value="Available">Available</option>
              <option value="Active">Active</option>
              <option value="Expired">Expired</option>
            </select>
          </div>
        </div>
      </div>

      {/* Policies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPolicies.map((policy) => {
          const StatusIcon = getStatusIcon(policy.status);
          return (
            <div key={policy.id} className="card hover:shadow-modal transition-shadow cursor-pointer">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-text-primary mb-1">{policy.name}</h3>
                  <p className="text-sm text-text-secondary">{policy.protocol}</p>
                </div>
                <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(policy.status)}`}>
                  <StatusIcon className="h-3 w-3" />
                  <span>{policy.status}</span>
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-text-secondary">Chain</span>
                  <span className="text-sm font-medium text-text-primary">{policy.chain}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-text-secondary">Coverage</span>
                  <span className="text-sm font-medium text-text-primary">{policy.coverage}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-text-secondary">Premium</span>
                  <span className="text-sm font-medium text-text-primary">{policy.premium}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-text-secondary">Duration</span>
                  <span className="text-sm font-medium text-text-primary">{policy.duration}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-text-secondary">Risk Level</span>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${getRiskColor(policy.risk)}`}>
                    {policy.risk}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-text-secondary">APY</span>
                  <span className="text-sm font-semibold text-secondary-500">{policy.apy}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <div className="flex flex-col sm:flex-row gap-2">
                  <button
                    onClick={() => setSelectedPolicy(policy)}
                    className="flex-1 btn-primary text-sm py-2"
                    disabled={policy.status === 'Expired'}
                  >
                    {policy.status === 'Active' ? 'View Details' : policy.status === 'Expired' ? 'Expired' : 'Purchase'}
                  </button>
                  <button className="btn-outline text-sm py-2 px-3">
                    <ExternalLink className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredPolicies.length === 0 && (
        <div className="text-center py-12">
          <Shield className="h-12 w-12 text-text-secondary mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-text-primary mb-2">No policies found</h3>
          <p className="text-text-secondary">Try adjusting your search or filter criteria</p>
        </div>
      )}

      {/* Policy Detail Modal */}
      {selectedPolicy && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg shadow-modal max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-xl font-bold text-text-primary mb-1">{selectedPolicy.name}</h2>
                  <p className="text-text-secondary">{selectedPolicy.protocol} on {selectedPolicy.chain}</p>
                </div>
                <button
                  onClick={() => setSelectedPolicy(null)}
                  className="text-text-secondary hover:text-text-primary"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4 mb-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-text-secondary">Coverage Amount</label>
                    <p className="text-lg font-semibold text-text-primary">{selectedPolicy.coverage}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-text-secondary">Premium</label>
                    <p className="text-lg font-semibold text-text-primary">{selectedPolicy.premium}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-text-secondary">Duration</label>
                    <p className="text-text-primary">{selectedPolicy.duration}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-text-secondary">APY</label>
                    <p className="text-secondary-500 font-semibold">{selectedPolicy.apy}</p>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-text-secondary">Underwriter</label>
                  <p className="text-text-primary">{selectedPolicy.underwriter}</p>
                </div>

                <div>
                  <label className="text-sm font-medium text-text-secondary">Risk Assessment</label>
                  <span className={`inline-block mt-1 text-xs font-medium px-2 py-1 rounded-full ${getRiskColor(selectedPolicy.risk)}`}>
                    {selectedPolicy.risk} Risk
                  </span>
                </div>

                <div className="bg-primary-50 p-4 rounded-md">
                  <h4 className="font-medium text-text-primary mb-2">Coverage Details</h4>
                  <ul className="text-sm text-text-secondary space-y-1">
                    <li>• Smart contract exploit protection</li>
                    <li>• Oracle failure coverage</li>
                    <li>• Governance attack protection</li>
                    <li>• Economic exploit coverage</li>
                  </ul>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => setSelectedPolicy(null)}
                  className="flex-1 btn-outline"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handlePurchasePolicy(selectedPolicy)}
                  className="flex-1 btn-primary"
                  disabled={selectedPolicy.status === 'Expired'}
                >
                  {selectedPolicy.status === 'Active' ? 'Already Purchased' : 'Purchase Policy'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}