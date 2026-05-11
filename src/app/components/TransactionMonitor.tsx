import { ArrowDownCircle, ArrowUpCircle, ArrowRightCircle, CheckCircle, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Transaction } from '../utils/fraudDetection';

interface TransactionMonitorProps {
  transactions: Transaction[];
}

export default function TransactionMonitor({ transactions }: TransactionMonitorProps) {
  return (
    <motion.div
      className="bg-gray-900 rounded-lg border border-gray-800 overflow-hidden"
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
    >
      <div className="px-6 py-4 border-b border-gray-800 bg-gradient-to-r from-gray-800 to-gray-900">
        <h2 className="text-xl font-semibold text-white">Live Transaction Stream</h2>
        <p className="text-sm text-gray-400 mt-1">Real-time monitoring of all banking transactions</p>
      </div>

      <div className="p-6">
        <div className="space-y-3 max-h-[600px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-gray-900">
          <AnimatePresence mode="popLayout">
            {transactions.length === 0 ? (
              <motion.div
                className="text-center py-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <p className="text-gray-500">Waiting for transactions...</p>
              </motion.div>
            ) : (
              transactions.map((transaction, index) => (
                <TransactionCard key={transaction.id} transaction={transaction} index={index} />
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

function TransactionCard({ transaction, index }: { transaction: Transaction; index: number }) {
  const getTypeIcon = () => {
    switch (transaction.type) {
      case 'DEPOSIT':
        return <ArrowDownCircle className="w-5 h-5 text-green-500" />;
      case 'WITHDRAWAL':
        return <ArrowUpCircle className="w-5 h-5 text-red-500" />;
      case 'TRANSFER':
        return <ArrowRightCircle className="w-5 h-5 text-blue-500" />;
    }
  };

  const getTypeColor = () => {
    switch (transaction.type) {
      case 'DEPOSIT':
        return 'bg-green-500/10 text-green-500';
      case 'WITHDRAWAL':
        return 'bg-red-500/10 text-red-500';
      case 'TRANSFER':
        return 'bg-blue-500/10 text-blue-500';
    }
  };

  return (
    <motion.div
      className="bg-gray-800/50 rounded-lg p-4 border border-gray-700 cursor-pointer relative overflow-hidden group"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.5) }}
      whileHover={{
        scale: 1.02,
        borderColor: '#4b5563',
        transition: { duration: 0.2 }
      }}
      layout
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/5 to-blue-500/0 opacity-0 group-hover:opacity-100"
        initial={{ x: '-100%' }}
        whileHover={{ x: '100%' }}
        transition={{ duration: 0.6 }}
      />
      <div className="flex items-start justify-between gap-4 relative z-10">
        <div className="flex items-start gap-3 flex-1">
          <div className={`p-2 rounded-lg ${getTypeColor()}`}>
            {getTypeIcon()}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <p className="font-medium text-white">{transaction.customerName}</p>
              <span className="text-xs text-gray-500">#{transaction.id.slice(3, 12)}</span>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span>{transaction.type}</span>
              {transaction.destination && (
                <>
                  <span>→</span>
                  <span>{transaction.destination}</span>
                </>
              )}
            </div>

            <p className="text-xs text-gray-500 mt-1">
              {transaction.timestamp.toLocaleTimeString()} • {transaction.customerId}
            </p>
          </div>
        </div>

        <div className="flex flex-col items-end gap-2">
          <p className="text-lg font-bold text-white">
            ₹{transaction.amount.toLocaleString('en-IN')}
          </p>
          <div className="flex items-center gap-1">
            {transaction.success ? (
              <>
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-xs text-green-500">Success</span>
              </>
            ) : (
              <>
                <XCircle className="w-4 h-4 text-red-500" />
                <span className="text-xs text-red-500">Failed</span>
              </>
            )}
          </div>
          <div className="text-xs text-gray-500">{transaction.location}</div>
        </div>
      </div>
    </motion.div>
  );
}
