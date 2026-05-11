import { AlertTriangle, Shield, AlertCircle, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Alert, Transaction, getRiskLevel } from '../utils/fraudDetection';

interface FraudAlertsProps {
  alerts: Alert[];
  transactions: Transaction[];
}

export default function FraudAlerts({ alerts, transactions }: FraudAlertsProps) {
  const sortedAlerts = [...alerts].sort((a, b) => b.riskScore - a.riskScore);

  return (
    <motion.div
      className="bg-gray-900 rounded-lg border border-gray-800 overflow-hidden"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.6 }}
    >
      <div className="px-6 py-4 border-b border-gray-800 bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-white">Fraud Alerts</h2>
            <p className="text-sm text-gray-400 mt-1">Detected suspicious activities</p>
          </div>
          <motion.div
            className="bg-red-500/10 text-red-500 px-3 py-1 rounded-full text-sm font-medium border border-red-500/20"
            animate={{
              scale: alerts.length > 0 ? [1, 1.1, 1] : 1
            }}
            transition={{
              duration: 0.5,
              repeat: alerts.length > 0 ? Infinity : 0,
              repeatDelay: 2
            }}
          >
            {alerts.length} Active
          </motion.div>
        </div>
      </div>

      <div className="p-6">
        <div className="space-y-3 max-h-[600px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-gray-900">
          <AnimatePresence mode="popLayout">
            {alerts.length === 0 ? (
              <motion.div
                className="text-center py-12"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4 }}
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  <Shield className="w-12 h-12 text-green-500 mx-auto mb-3" />
                </motion.div>
                <p className="text-gray-400">No fraud detected</p>
                <p className="text-sm text-gray-600 mt-1">All systems secure</p>
              </motion.div>
            ) : (
              sortedAlerts.map((alert, index) => {
                const transaction = transactions.find(t => t.id === alert.transactionId);
                return transaction ? (
                  <AlertCard key={alert.id} alert={alert} transaction={transaction} index={index} />
                ) : null;
              })
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

function AlertCard({ alert, transaction, index }: { alert: Alert; transaction: Transaction; index: number }) {
  const riskLevel = getRiskLevel(alert.riskScore);

  const getRiskConfig = () => {
    switch (riskLevel) {
      case 'CRITICAL':
        return {
          icon: <AlertTriangle className="w-5 h-5" />,
          bgColor: 'bg-red-500/10',
          borderColor: 'border-red-500/50',
          textColor: 'text-red-500',
          badgeColor: 'bg-red-500'
        };
      case 'HIGH':
        return {
          icon: <AlertCircle className="w-5 h-5" />,
          bgColor: 'bg-orange-500/10',
          borderColor: 'border-orange-500/50',
          textColor: 'text-orange-500',
          badgeColor: 'bg-orange-500'
        };
      case 'MEDIUM':
        return {
          icon: <AlertCircle className="w-5 h-5" />,
          bgColor: 'bg-yellow-500/10',
          borderColor: 'border-yellow-500/50',
          textColor: 'text-yellow-500',
          badgeColor: 'bg-yellow-500'
        };
      default:
        return {
          icon: <Info className="w-5 h-5" />,
          bgColor: 'bg-blue-500/10',
          borderColor: 'border-blue-500/50',
          textColor: 'text-blue-500',
          badgeColor: 'bg-blue-500'
        };
    }
  };

  const config = getRiskConfig();

  return (
    <motion.div
      className={`rounded-lg p-4 border ${config.borderColor} ${config.bgColor} cursor-pointer group relative overflow-hidden`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 50 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.5) }}
      whileHover={{
        scale: 1.03,
        transition: { duration: 0.2 }
      }}
      layout
    >
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100"
        style={{
          background: `linear-gradient(135deg, ${config.borderColor.includes('red') ? '#ef444420' :
                      config.borderColor.includes('orange') ? '#f9731620' :
                      config.borderColor.includes('yellow') ? '#eab30820' : '#3b82f620'}, transparent)`
        }}
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />
      <div className="flex items-start gap-3 relative z-10">
        <div className={`p-2 rounded-lg ${config.bgColor} ${config.textColor}`}>
          {config.icon}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div>
              <h3 className={`font-semibold ${config.textColor}`}>{alert.ruleName}</h3>
              <p className="text-xs text-gray-500 mt-0.5">
                {alert.detectedAt.toLocaleTimeString()}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className={`text-xs font-bold ${config.textColor}`}>{alert.riskScore}</span>
              <span className={`px-2 py-0.5 rounded text-xs font-medium text-white ${config.badgeColor}`}>
                {riskLevel}
              </span>
            </div>
          </div>

          <p className="text-sm text-gray-400 mb-3">{alert.description}</p>

          <div className="bg-gray-800/50 rounded p-3 border border-gray-700">
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="text-gray-500">Customer:</span>
                <p className="text-white font-medium mt-0.5">{transaction.customerName}</p>
              </div>
              <div>
                <span className="text-gray-500">Amount:</span>
                <p className="text-white font-medium mt-0.5">
                  ₹{transaction.amount.toLocaleString('en-IN')}
                </p>
              </div>
              <div>
                <span className="text-gray-500">Type:</span>
                <p className="text-white font-medium mt-0.5">{transaction.type}</p>
              </div>
              <div>
                <span className="text-gray-500">Location:</span>
                <p className="text-white font-medium mt-0.5">{transaction.location}</p>
              </div>
              <div>
                <span className="text-gray-500">Device:</span>
                <p className="text-white font-medium mt-0.5 truncate">{transaction.device}</p>
              </div>
              <div>
                <span className="text-gray-500">Transaction ID:</span>
                <p className="text-white font-medium mt-0.5 truncate">
                  {transaction.id.slice(3, 12)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
