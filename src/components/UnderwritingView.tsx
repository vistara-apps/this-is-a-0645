import { useState } from 'react';
import { Coins, TrendingUp, Users, AlertCircle, Plus } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

interface UnderwritingPool {
  id: string;
  name: string;
  chain: string;
  totalStaked: string;
  apy: string;
  capacity: string;
  utilization: number;
  riskScore: 'Low' | 'Medium' | 'High';
  minStake: string;
  participants: number;
}

const mockPools: UnderwritingPool[] = [
  {
    id: '1',
    name: 'Ethereum DeFi Pool',
    chain: 'Ethereum',
    totalStaked: '$2.4M',
    apy: '12.5%',
    capacity: '$5M',
    utilization: 48,
    riskScore: 'Medium',
    minStake: '$1,000',
    participants: 156,
  },
  {
    id: '2',
    name: 'Polygon Yield Pool',
    chain: 'Polygon',
    totalStaked: '$890K',
    apy: '15.8%',
    capacity: '$2M',
    utilization: 44,
    riskScore: 'Low',
    minStake: '$500',
    participants: 89,
  },
  {
    id: '3',
    name: 'Arbitrum Risk Pool',
    chain: 'Arbitrum',
    totalStaked: '$1.6M',
    apy: '18.2%',
    capacity: '$3M',
    utilization: 53,
    riskScore: 'High',
    minStake: '$2,000',
    participants: 67,
  },
  {
    id: '4',
    name: 'Optimism Safety Pool',
    chain: 'Optimism',
    totalStaked: '$720K',
    apy: '10.9%',
    capacity: '$1.5M',
    utilization: 48,
    riskScore: 'Low',
    minStake: '$750',
    participants: 43,
  },
];

export function UnderwritingView() {
  const [selectedPool, setSelectedPool] = useState<UnderwritingPool | null>(null);
  const [stakeAmount, setStakeAmount] = useState('');
  const { createSession } = usePaymentContext();

  const handleStake = async (pool: UnderwritingPool) => {
    if (!stakeAmount || parseFloat(stakeAmount) < parseFloat(pool.minStake.replace(/[^0-9.]/g, ''))) {
      alert(`Minimum stake amount is ${pool.minStake}`);
      return;
    }

    try {
      await createSession();
      // Simulate staking success
      alert(`Successfully staked $${stakeAmount} in ${pool.name}!`);
      setSelectedPool(null);
      setStakeAmount('');
    } catch (error) {
      console.error('Staking failed:', error);
      alert('Staking failed. Please connect your wallet and try again.');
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

  const getUtilizationColor = (utilization: number) => {
    if (utilization < 30) return 'bg-secondary-500';
    if (utilization < 70) return 'bg-yellow-500';
    return 'bg-accent-500';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2">Underwriting Pools</h1>
        <p className="text-text-secondary">Stake your capital to underwrite insurance policies and earn yield</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {[
          { title: 'Your Total Staked', value: '$25,400', icon: Coins, change: '+8.3%' },
          { title: 'Monthly Yield', value: '$2,180', icon: TrendingUp, change: '+12.5%' },
          { title: 'Active Pools', value: '3', icon: Users, change: '+1' },
          { title: 'Risk Score', value: 'Medium', icon: AlertCircle, change: 'Stable' },
        ].map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <div key={index} className="card">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-primary-50 rounded-md">
                  <IconComponent className="h-5 w-5 text-primary-600" />
                </div>
                <span className="text-sm font-medium text-secondary-500">{stat.change}</span>
              </div>
              <h3 className="text-text-secondary text-sm font-medium mb-1">{stat.title}</h3>
              <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
            </div>
          );
        })}
      </div>

      {/* Pools Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {mockPools.map((pool) => (
          <div key={pool.id} className="card hover:shadow-modal transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold text-text-primary mb-1">{pool.name}</h3>
                <p className="text-sm text-text-secondary">{pool.chain}</p>
              </div>
              <span className={`text-xs font-medium px-2 py-1 rounded-full ${getRiskColor(pool.riskScore)}`}>
                {pool.riskScore} Risk
              </span>
            </div>

            <div className="space-y-4 mb-6">
              {/* APY Display */}
              <div className="text-center p-4 bg-primary-50 rounded-md">
                <div className="text-2xl font-bold text-primary-600 mb-1">{pool.apy}</div>
                <div className="text-sm text-text-secondary">Annual Yield</div>
              </div>

              {/* Pool Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-text-secondary">Total Staked</label>
                  <p className="text-lg font-semibold text-text-primary">{pool.totalStaked}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-text-secondary">Capacity</label>
                  <p className="text-lg font-semibold text-text-primary">{pool.capacity}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-text-secondary">Min. Stake</label>
                  <p className="text-text-primary">{pool.minStake}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-text-secondary">Participants</label>
                  <p className="text-text-primary">{pool.participants}</p>
                </div>
              </div>

              {/* Utilization Bar */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-medium text-text-secondary">Utilization</label>
                  <span className="text-sm text-text-primary">{pool.utilization}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${getUtilizationColor(pool.utilization)}`}
                    style={{ width: `${pool.utilization}%` }}
                  />
                </div>
              </div>
            </div>

            <button
              onClick={() => setSelectedPool(pool)}
              className="w-full btn-primary flex items-center justify-center space-x-2"
            >
              <Plus className="h-4 w-4" />
              <span>Stake in Pool</span>
            </button>
          </div>
        ))}
      </div>

      {/* Staking Modal */}
      {selectedPool && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg shadow-modal max-w-lg w-full">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-xl font-bold text-text-primary mb-1">Stake in {selectedPool.name}</h2>
                  <p className="text-text-secondary">{selectedPool.chain} • {selectedPool.apy} APY</p>
                </div>
                <button
                  onClick={() => setSelectedPool(null)}
                  className="text-text-secondary hover:text-text-primary"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4 mb-6">
                <div className="bg-primary-50 p-4 rounded-md">
                  <h4 className="font-medium text-text-primary mb-2">Pool Information</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-text-secondary">Risk Level:</span>
                      <span className={`ml-2 text-xs font-medium px-2 py-1 rounded-full ${getRiskColor(selectedPool.riskScore)}`}>
                        {selectedPool.riskScore}
                      </span>
                    </div>
                    <div>
                      <span className="text-text-secondary">Min. Stake:</span>
                      <span className="ml-2 font-medium text-text-primary">{selectedPool.minStake}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Stake Amount (USD)
                  </label>
                  <input
                    type="number"
                    value={stakeAmount}
                    onChange={(e) => setStakeAmount(e.target.value)}
                    placeholder={`Minimum ${selectedPool.minStake}`}
                    className="w-full px-4 py-3 border border-border rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none text-lg"
                  />
                </div>

                <div className="bg-yellow-50 p-4 rounded-md">
                  <div className="flex items-start space-x-3">
                    <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-yellow-800 mb-1">Risk Warning</h4>
                      <p className="text-sm text-yellow-700">
                        Underwriting involves risk of capital loss. Staked funds may be used to pay claims. 
                        Please understand the risks before proceeding.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => setSelectedPool(null)}
                  className="flex-1 btn-outline"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleStake(selectedPool)}
                  className="flex-1 btn-primary"
                  disabled={!stakeAmount}
                >
                  Stake ${stakeAmount || '0'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}