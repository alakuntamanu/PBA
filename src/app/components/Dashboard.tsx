import { useState, useEffect } from 'react';
import { AlertTriangle, Shield, Activity, TrendingUp, DollarSign, Users, LogOut, User as UserIcon, Settings } from 'lucide-react';
import { motion } from 'motion/react';
import TransactionMonitor from './TransactionMonitor';
import FraudAlerts from './FraudAlerts';
import Analytics from './Analytics';
import Tutorial from './Tutorial';
import { Transaction, Alert, generateMockTransaction, detectFraud } from '../utils/fraudDetection';
import { useAuth } from '../utils/authContext';

export default function Dashboard() {
  const { user, logout, completeOnboarding } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [isMonitoring, setIsMonitoring] = useState(true);
  const [showTutorial, setShowTutorial] = useState(user?.isFirstLogin || false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [stats, setStats] = useState({
    totalTransactions: 0,
    suspiciousTransactions: 0,
    blockedAmount: 0,
    detectionRate: 0
  });

  const handleTutorialComplete = () => {
    setShowTutorial(false);
    completeOnboarding();
  };

  // Simulate real-time transaction processing
  useEffect(() => {
    if (!isMonitoring) return;

    const interval = setInterval(() => {
      const newTransaction = generateMockTransaction();
      const fraudAlerts = detectFraud(newTransaction, transactions);

      setTransactions(prev => [newTransaction, ...prev.slice(0, 49)]);

      if (fraudAlerts.length > 0) {
        setAlerts(prev => [...fraudAlerts, ...prev.slice(0, 99)]);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [isMonitoring, transactions]);

  // Update statistics
  useEffect(() => {
    const suspicious = alerts.length;
    const total = transactions.length;
    const blocked = alerts.reduce((sum, alert) => {
      const trans = transactions.find(t => t.id === alert.transactionId);
      return sum + (trans?.amount || 0);
    }, 0);

    setStats({
      totalTransactions: total,
      suspiciousTransactions: suspicious,
      blockedAmount: blocked,
      detectionRate: total > 0 ? (suspicious / total) * 100 : 0
    });
  }, [transactions, alerts]);

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Tutorial */}
      {showTutorial && <Tutorial onComplete={handleTutorialComplete} />}

      {/* Header */}
      <header className="bg-gray-900 border-b border-gray-800">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-blue-500" />
              <div>
                <h1 className="text-2xl font-bold text-white">FraudGuard</h1>
                <p className="text-sm text-gray-400">{user?.bankName || 'Bank Fraud Detection System'}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Activity className={`w-5 h-5 ${isMonitoring ? 'text-green-500 animate-pulse' : 'text-gray-500'}`} />
                <span className="text-sm text-gray-300">
                  {isMonitoring ? 'Monitoring Active' : 'Monitoring Paused'}
                </span>
              </div>
              <button
                onClick={() => setIsMonitoring(!isMonitoring)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  isMonitoring
                    ? 'bg-red-600 hover:bg-red-700 text-white'
                    : 'bg-green-600 hover:bg-green-700 text-white'
                }`}
              >
                {isMonitoring ? 'Pause' : 'Resume'}
              </button>

              {/* User Menu */}
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center gap-2 px-3 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                    <UserIcon className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-left hidden md:block">
                    <p className="text-sm font-medium text-white">{user?.name}</p>
                    <p className="text-xs text-gray-400 capitalize">{user?.role}</p>
                  </div>
                </button>

                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-64 bg-gray-800 rounded-lg shadow-xl border border-gray-700 py-2 z-50">
                    <div className="px-4 py-3 border-b border-gray-700">
                      <p className="text-sm font-medium text-white">{user?.name}</p>
                      <p className="text-xs text-gray-400">{user?.email}</p>
                    </div>
                    <button
                      onClick={() => setShowTutorial(true)}
                      className="w-full px-4 py-2 text-left text-sm text-gray-300 hover:bg-gray-700 flex items-center gap-2"
                    >
                      <Settings className="w-4 h-4" />
                      View Tutorial
                    </button>
                    <button
                      onClick={logout}
                      className="w-full px-4 py-2 text-left text-sm text-red-400 hover:bg-gray-700 flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Stats Grid */}
      <motion.div
        className="px-6 py-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            icon={<Activity className="w-6 h-6" />}
            title="Total Transactions"
            value={stats.totalTransactions.toLocaleString()}
            color="blue"
            delay={0.1}
          />
          <StatCard
            icon={<AlertTriangle className="w-6 h-6" />}
            title="Suspicious Activities"
            value={stats.suspiciousTransactions.toLocaleString()}
            color="red"
            delay={0.2}
          />
          <StatCard
            icon={<DollarSign className="w-6 h-6" />}
            title="Blocked Amount"
            value={`₹${stats.blockedAmount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`}
            color="yellow"
            delay={0.3}
          />
          <StatCard
            icon={<TrendingUp className="w-6 h-6" />}
            title="Detection Rate"
            value={`${stats.detectionRate.toFixed(1)}%`}
            color="green"
            delay={0.4}
          />
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="px-6 pb-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <TransactionMonitor transactions={transactions} />
        </div>
        <div>
          <FraudAlerts alerts={alerts} transactions={transactions} />
        </div>
      </div>

      {/* Analytics */}
      <div className="px-6 pb-6">
        <Analytics alerts={alerts} transactions={transactions} />
      </div>
    </div>
  );
}

interface StatCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  color: 'blue' | 'red' | 'yellow' | 'green';
  delay: number;
}

function StatCard({ icon, title, value, color, delay }: StatCardProps) {
  const colorClasses = {
    blue: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    red: 'bg-red-500/10 text-red-500 border-red-500/20',
    yellow: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
    green: 'bg-green-500/10 text-green-500 border-green-500/20'
  };

  return (
    <motion.div
      className="bg-gray-900 rounded-lg p-6 border border-gray-800 overflow-hidden relative group cursor-pointer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{
        scale: 1.05,
        borderColor: color === 'blue' ? '#3b82f6' :
                    color === 'red' ? '#ef4444' :
                    color === 'yellow' ? '#eab308' : '#22c55e',
        transition: { duration: 0.2 }
      }}
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-300"
        style={{
          background: color === 'blue' ? 'linear-gradient(135deg, #3b82f6, transparent)' :
                     color === 'red' ? 'linear-gradient(135deg, #ef4444, transparent)' :
                     color === 'yellow' ? 'linear-gradient(135deg, #eab308, transparent)' :
                     'linear-gradient(135deg, #22c55e, transparent)'
        }}
      />
      <div className="flex items-center justify-between relative z-10">
        <div className="flex-1">
          <p className="text-sm text-gray-400 mb-1">{title}</p>
          <motion.p
            className="text-2xl font-bold text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: delay + 0.2 }}
          >
            {value}
          </motion.p>
        </div>
        <motion.div
          className={`p-3 rounded-lg border ${colorClasses[color]}`}
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.6 }}
        >
          {icon}
        </motion.div>
      </div>
    </motion.div>
  );
}
