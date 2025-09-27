import { useState } from 'react';
import { Shield, TrendingUp, Users, AlertTriangle, ArrowUpRight } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

type View = 'dashboard' | 'policies' | 'underwriting' | 'claims' | 'subscription';

interface DashboardProps {
  onNavigate: (view: View) => void;
}

const coverageData = [
  { month: 'Jan', coverage: 2400000, claims: 240000 },
  { month: 'Feb', coverage: 2600000, claims: 180000 },
  { month: 'Mar', coverage: 2800000, claims: 320000 },
  { month: 'Apr', coverage: 3200000, claims: 280000 },
  { month: 'May', coverage: 3600000, claims: 420000 },
  { month: 'Jun', coverage: 4200000, claims: 380000 },
];

const chainData = [
  { chain: 'Ethereum', policies: 245, coverage: '$2.4M' },
  { chain: 'Polygon', policies: 189, coverage: '$1.8M' },
  { chain: 'Arbitrum', policies: 156, coverage: '$1.2M' },
  { chain: 'Optimism', policies: 134, coverage: '$980K' },
  { chain: 'Base', policies: 98, coverage: '$720K' },
];

export function Dashboard({ onNavigate }: DashboardProps) {
  const [timeframe, setTimeframe] = useState<'24h' | '7d' | '30d' | '90d'>('30d');

  const stats = [
    {
      title: 'Total Coverage',
      value: '$4.2M',
      change: '+12.5%',
      changeType: 'positive' as const,
      icon: Shield,
    },
    {
      title: 'Active Policies',
      value: '822',
      change: '+8.3%',
      changeType: 'positive' as const,
      icon: TrendingUp,
    },
    {
      title: 'Underwriters',
      value: '156',
      change: '+15.7%',
      changeType: 'positive' as const,
      icon: Users,
    },
    {
      title: 'Claims Pending',
      value: '23',
      change: '-4.2%',
      changeType: 'negative' as const,
      icon: AlertTriangle,
    },
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg p-6 sm:p-8 text-white">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">Welcome to PolyGuard</h1>
        <p className="text-primary-100 mb-6 text-sm sm:text-base">
          Your cross-chain smart contract insurance dashboard. Monitor your coverage, track claims, and discover new protection opportunities.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <button
            onClick={() => onNavigate('policies')}
            className="bg-white text-primary-600 px-4 sm:px-6 py-2 sm:py-3 rounded-md font-semibold hover:bg-primary-50 transition-colors flex items-center justify-center space-x-2"
          >
            <span>Browse Policies</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
          <button
            onClick={() => onNavigate('underwriting')}
            className="bg-primary-700 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-md font-semibold hover:bg-primary-800 transition-colors"
          >
            Start Underwriting
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <div key={index} className="card">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 bg-primary-50 rounded-md">
                  <IconComponent className="h-5 w-5 text-primary-600" />
                </div>
                <span className={`text-sm font-medium ${
                  stat.changeType === 'positive' ? 'text-secondary-500' : 'text-accent-500'
                }`}>
                  {stat.change}
                </span>
              </div>
              <h3 className="text-text-secondary text-sm font-medium mb-1">{stat.title}</h3>
              <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
            </div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Coverage Trends */}
        <div className="card">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
            <h3 className="text-lg font-semibold text-text-primary mb-3 sm:mb-0">Coverage & Claims Trends</h3>
            <div className="flex space-x-2">
              {(['24h', '7d', '30d', '90d'] as const).map((period) => (
                <button
                  key={period}
                  onClick={() => setTimeframe(period)}
                  className={`px-3 py-1 text-sm rounded-md transition-colors ${
                    timeframe === period
                      ? 'bg-primary-500 text-white'
                      : 'bg-primary-50 text-primary-600 hover:bg-primary-100'
                  }`}
                >
                  {period}
                </button>
              ))}
            </div>
          </div>
          <div className="h-64 sm:h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={coverageData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" fontSize={12} />
                <YAxis stroke="#6b7280" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 16px hsla(210, 30%, 15%, 0.08)',
                  }}
                  formatter={(value: number, name: string) => [
                    `$${(value / 1000000).toFixed(1)}M`,
                    name === 'coverage' ? 'Total Coverage' : 'Claims Paid'
                  ]}
                />
                <Line type="monotone" dataKey="coverage" stroke="hsl(210, 80%, 55%)" strokeWidth={3} dot={{ fill: 'hsl(210, 80%, 55%)' }} />
                <Line type="monotone" dataKey="claims" stroke="hsl(160, 60%, 50%)" strokeWidth={3} dot={{ fill: 'hsl(160, 60%, 50%)' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chain Distribution */}
        <div className="card">
          <h3 className="text-lg font-semibold text-text-primary mb-6">Coverage by Chain</h3>
          <div className="h-64 sm:h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chainData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis type="number" stroke="#6b7280" fontSize={12} />
                <YAxis dataKey="chain" type="category" stroke="#6b7280" fontSize={12} width={80} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 16px hsla(210, 30%, 15%, 0.08)',
                  }}
                  formatter={(value: number) => [`${value} policies`, 'Active Policies']}
                />
                <Bar dataKey="policies" fill="hsl(210, 80%, 55%)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <h3 className="text-lg font-semibold text-text-primary mb-6">Recent Activity</h3>
        <div className="space-y-4">
          {[
            { type: 'Policy Purchase', details: 'Uniswap V3 Pool coverage on Ethereum', amount: '$2,400', time: '2 hours ago' },
            { type: 'Claim Verified', details: 'Compound III exploit claim processed', amount: '$15,000', time: '4 hours ago' },
            { type: 'Stake Added', details: 'New underwriter joined Arbitrum pool', amount: '$50,000', time: '6 hours ago' },
            { type: 'Policy Expired', details: 'Aave V3 coverage renewal needed', amount: '$1,800', time: '1 day ago' },
          ].map((activity, index) => (
            <div key={index} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 bg-primary-50 rounded-md">
              <div className="mb-2 sm:mb-0">
                <h4 className="font-medium text-text-primary">{activity.type}</h4>
                <p className="text-sm text-text-secondary">{activity.details}</p>
              </div>
              <div className="flex flex-col sm:items-end">
                <span className="font-semibold text-text-primary">{activity.amount}</span>
                <span className="text-xs text-text-secondary">{activity.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}