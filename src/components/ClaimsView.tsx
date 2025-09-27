import { useState } from 'react';
import { AlertTriangle, CheckCircle, Clock, ExternalLink, Plus, FileText } from 'lucide-react';

interface Claim {
  id: string;
  policyName: string;
  protocol: string;
  chain: string;
  claimAmount: string;
  incidentDate: string;
  submittedDate: string;
  status: 'Pending' | 'Under Review' | 'Approved' | 'Rejected' | 'Paid';
  description: string;
  txHash?: string;
  oracleVerified: boolean;
}

const mockClaims: Claim[] = [
  {
    id: '1',
    policyName: 'Uniswap V3 Pool Protection',
    protocol: 'Uniswap V3',
    chain: 'Ethereum',
    claimAmount: '$15,000',
    incidentDate: '2024-01-15',
    submittedDate: '2024-01-16',
    status: 'Approved',
    description: 'MEV exploit resulted in impermanent loss exceeding coverage threshold',
    txHash: '0x1234...abcd',
    oracleVerified: true,
  },
  {
    id: '2',
    policyName: 'Aave V3 Lending Pool',
    protocol: 'Aave V3',
    chain: 'Polygon',
    claimAmount: '$8,500',
    incidentDate: '2024-01-18',
    submittedDate: '2024-01-19',
    status: 'Under Review',
    description: 'Oracle manipulation attack affecting lending rates',
    txHash: '0x5678...efgh',
    oracleVerified: false,
  },
  {
    id: '3',
    policyName: 'Compound III Coverage',
    protocol: 'Compound',
    chain: 'Arbitrum',
    claimAmount: '$3,200',
    incidentDate: '2024-01-20',
    submittedDate: '2024-01-21',
    status: 'Pending',
    description: 'Smart contract bug caused liquidation error',
    oracleVerified: false,
  },
];

export function ClaimsView() {
  const [showNewClaimModal, setShowNewClaimModal] = useState(false);
  const [selectedClaim, setSelectedClaim] = useState<Claim | null>(null);
  const [newClaim, setNewClaim] = useState({
    policyId: '',
    description: '',
    txHash: '',
    incidentDate: '',
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Approved':
      case 'Paid':
        return 'text-secondary-500 bg-secondary-500/10';
      case 'Under Review':
        return 'text-yellow-600 bg-yellow-600/10';
      case 'Pending':
        return 'text-primary-600 bg-primary-500/10';
      case 'Rejected':
        return 'text-accent-500 bg-accent-500/10';
      default:
        return 'text-text-secondary bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Approved':
      case 'Paid':
        return CheckCircle;
      case 'Under Review':
      case 'Pending':
        return Clock;
      case 'Rejected':
        return AlertTriangle;
      default:
        return Clock;
    }
  };

  const handleSubmitClaim = () => {
    // Simulate claim submission
    alert('Claim submitted successfully! You will receive updates via email.');
    setShowNewClaimModal(false);
    setNewClaim({ policyId: '', description: '', txHash: '', incidentDate: '' });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-text-primary mb-2">Claims Management</h1>
          <p className="text-text-secondary">Submit and track your insurance claims</p>
        </div>
        <button
          onClick={() => setShowNewClaimModal(true)}
          className="mt-4 sm:mt-0 btn-primary flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Submit New Claim</span>
        </button>
      </div>

      {/* Claims Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {[
          { title: 'Total Claims', value: '12', subtitle: 'All time' },
          { title: 'Pending Review', value: '3', subtitle: 'Awaiting verification' },
          { title: 'Total Paid', value: '$48,200', subtitle: 'Successful claims' },
          { title: 'Success Rate', value: '89%', subtitle: 'Claims approved' },
        ].map((stat, index) => (
          <div key={index} className="card text-center">
            <div className="text-2xl font-bold text-text-primary mb-1">{stat.value}</div>
            <div className="text-sm font-medium text-text-secondary mb-1">{stat.title}</div>
            <div className="text-xs text-text-secondary">{stat.subtitle}</div>
          </div>
        ))}
      </div>

      {/* Claims List */}
      <div className="space-y-4">
        {mockClaims.map((claim) => {
          const StatusIcon = getStatusIcon(claim.status);
          return (
            <div key={claim.id} className="card hover:shadow-modal transition-shadow cursor-pointer">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                <div className="flex-1 mb-4 lg:mb-0">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-text-primary mb-1">{claim.policyName}</h3>
                      <p className="text-sm text-text-secondary">{claim.protocol} on {claim.chain}</p>
                    </div>
                    <div className="mt-2 sm:mt-0 flex items-center space-x-1">
                      <div className={`flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(claim.status)}`}>
                        <StatusIcon className="h-3 w-3" />
                        <span>{claim.status}</span>
                      </div>
                      {claim.oracleVerified && (
                        <div className="bg-secondary-500/10 text-secondary-500 px-2 py-1 rounded-full text-xs font-medium">
                          Oracle Verified
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                    <div>
                      <label className="text-text-secondary">Claim Amount</label>
                      <p className="font-semibold text-text-primary">{claim.claimAmount}</p>
                    </div>
                    <div>
                      <label className="text-text-secondary">Incident Date</label>
                      <p className="text-text-primary">{claim.incidentDate}</p>
                    </div>
                    <div>
                      <label className="text-text-secondary">Submitted</label>
                      <p className="text-text-primary">{claim.submittedDate}</p>
                    </div>
                  </div>

                  <div className="mt-3">
                    <label className="text-sm text-text-secondary">Description</label>
                    <p className="text-sm text-text-primary mt-1">{claim.description}</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-2 lg:ml-6">
                  <button
                    onClick={() => setSelectedClaim(claim)}
                    className="btn-outline text-sm py-2 px-4"
                  >
                    View Details
                  </button>
                  {claim.txHash && (
                    <button className="btn-outline text-sm py-2 px-4 flex items-center space-x-2">
                      <ExternalLink className="h-3 w-3" />
                      <span>View Tx</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {mockClaims.length === 0 && (
        <div className="text-center py-12">
          <FileText className="h-12 w-12 text-text-secondary mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-text-primary mb-2">No claims submitted</h3>
          <p className="text-text-secondary mb-4">Submit your first claim to get started</p>
          <button
            onClick={() => setShowNewClaimModal(true)}
            className="btn-primary"
          >
            Submit New Claim
          </button>
        </div>
      )}

      {/* New Claim Modal */}
      {showNewClaimModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg shadow-modal max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <h2 className="text-xl font-bold text-text-primary">Submit New Claim</h2>
                <button
                  onClick={() => setShowNewClaimModal(false)}
                  className="text-text-secondary hover:text-text-primary"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Policy
                  </label>
                  <select
                    value={newClaim.policyId}
                    onChange={(e) => setNewClaim({ ...newClaim, policyId: e.target.value })}
                    className="w-full px-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                  >
                    <option value="">Select a policy</option>
                    <option value="1">Uniswap V3 Pool Protection</option>
                    <option value="2">Aave V3 Lending Pool</option>
                    <option value="3">Compound III Coverage</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Incident Date
                  </label>
                  <input
                    type="date"
                    value={newClaim.incidentDate}
                    onChange={(e) => setNewClaim({ ...newClaim, incidentDate: e.target.value })}
                    className="w-full px-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Transaction Hash (Optional)
                  </label>
                  <input
                    type="text"
                    value={newClaim.txHash}
                    onChange={(e) => setNewClaim({ ...newClaim, txHash: e.target.value })}
                    placeholder="0x..."
                    className="w-full px-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Incident Description
                  </label>
                  <textarea
                    value={newClaim.description}
                    onChange={(e) => setNewClaim({ ...newClaim, description: e.target.value })}
                    placeholder="Describe what happened and why you believe this qualifies for a claim..."
                    rows={4}
                    className="w-full px-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none resize-none"
                  />
                </div>

                <div className="bg-yellow-50 p-4 rounded-md">
                  <div className="flex items-start space-x-3">
                    <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-yellow-800 mb-1">Claim Review Process</h4>
                      <p className="text-sm text-yellow-700">
                        Claims are reviewed by our automated oracle system and human validators. 
                        Processing typically takes 2-7 business days.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => setShowNewClaimModal(false)}
                  className="flex-1 btn-outline"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmitClaim}
                  className="flex-1 btn-primary"
                  disabled={!newClaim.policyId || !newClaim.description || !newClaim.incidentDate}
                >
                  Submit Claim
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Claim Detail Modal */}
      {selectedClaim && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg shadow-modal max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <h2 className="text-xl font-bold text-text-primary">Claim Details</h2>
                <button
                  onClick={() => setSelectedClaim(null)}
                  className="text-text-secondary hover:text-text-primary"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-text-primary mb-2">{selectedClaim.policyName}</h3>
                  <p className="text-text-secondary">{selectedClaim.protocol} on {selectedClaim.chain}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-text-secondary">Status</label>
                    <div className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-medium mt-1 ${getStatusColor(selectedClaim.status)}`}>
                      {React.createElement(getStatusIcon(selectedClaim.status), { className: "h-3 w-3" })}
                      <span>{selectedClaim.status}</span>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-text-secondary">Amount</label>
                    <p className="text-lg font-semibold text-text-primary">{selectedClaim.claimAmount}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-text-secondary">Incident Date</label>
                    <p className="text-text-primary">{selectedClaim.incidentDate}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-text-secondary">Submitted</label>
                    <p className="text-text-primary">{selectedClaim.submittedDate}</p>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-text-secondary">Description</label>
                  <p className="text-text-primary mt-1">{selectedClaim.description}</p>
                </div>

                {selectedClaim.txHash && (
                  <div>
                    <label className="text-sm font-medium text-text-secondary">Transaction Hash</label>
                    <div className="flex items-center space-x-2 mt-1">
                      <code className="text-sm bg-gray-100 px-2 py-1 rounded">{selectedClaim.txHash}</code>
                      <button className="text-primary-600 hover:text-primary-700">
                        <ExternalLink className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}

                {selectedClaim.oracleVerified && (
                  <div className="bg-secondary-50 p-4 rounded-md">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-5 w-5 text-secondary-500" />
                      <span className="font-medium text-secondary-700">Oracle Verified</span>
                    </div>
                    <p className="text-sm text-secondary-600 mt-1">
                      This claim has been automatically verified by our oracle network.
                    </p>
                  </div>
                )}
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setSelectedClaim(null)}
                  className="flex-1 btn-outline"
                >
                  Close
                </button>
                {selectedClaim.txHash && (
                  <button className="btn-primary flex items-center space-x-2">
                    <ExternalLink className="h-4 w-4" />
                    <span>View on Explorer</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}