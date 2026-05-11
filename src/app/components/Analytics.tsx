import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { motion } from 'motion/react';
import { Alert, Transaction, getRiskLevel } from '../utils/fraudDetection';

interface AnalyticsProps {
  alerts: Alert[];
  transactions: Transaction[];
}

export default function Analytics({ alerts, transactions }: AnalyticsProps) {
  const riskDistribution = alerts.reduce((acc, alert) => {
    const level = getRiskLevel(alert.riskScore);
    acc[level] = (acc[level] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const riskData = [
    { id: 'risk-critical', name: 'CRITICAL', value: riskDistribution.CRITICAL || 0, color: '#ef4444' },
    { id: 'risk-high', name: 'HIGH', value: riskDistribution.HIGH || 0, color: '#f97316' },
    { id: 'risk-medium', name: 'MEDIUM', value: riskDistribution.MEDIUM || 0, color: '#eab308' },
    { id: 'risk-low', name: 'LOW', value: riskDistribution.LOW || 0, color: '#3b82f6' }
  ].filter(item => item.value > 0);

  const ruleBreakdown = alerts.reduce((acc, alert) => {
    acc[alert.ruleName] = (acc[alert.ruleName] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const ruleData = Object.entries(ruleBreakdown).map(([name, count], index) => ({
    id: `rule-${name.replace(/\s+/g, '-').toLowerCase()}-${index}`,
    name,
    count
  }));

  const typeDistribution = transactions.reduce((acc, trans) => {
    acc[trans.type] = (acc[trans.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const typeData = [
    { id: 'type-deposit', name: 'DEPOSIT', value: typeDistribution.DEPOSIT || 0, color: '#22c55e' },
    { id: 'type-withdrawal', name: 'WITHDRAWAL', value: typeDistribution.WITHDRAWAL || 0, color: '#ef4444' },
    { id: 'type-transfer', name: 'TRANSFER', value: typeDistribution.TRANSFER || 0, color: '#3b82f6' }
  ].filter(item => item.value > 0);

  const timelineData = transactions.slice(0, 10).reverse().map((trans, idx) => {
    const hasAlert = alerts.some(alert => alert.transactionId === trans.id);
    return {
      id: `timeline-${trans.id}`,
      name: `T${idx + 1}`,
      amount: trans.amount,
      suspicious: hasAlert ? trans.amount : 0
    };
  });

  return (
    <motion.div
      className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.7 }}
    >
      <motion.div
        className="bg-gray-900 rounded-lg border border-gray-800 p-6 overflow-hidden group cursor-pointer relative"
        whileHover={{ borderColor: '#3b82f6', transition: { duration: 0.3 } }}
      >
        <motion.div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <h3 className="text-lg font-semibold text-white mb-4 relative z-10">Risk Level Distribution</h3>
        <div className="relative z-10">
          {riskData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={riskData} cx="50%" cy="50%" labelLine={false} label={({ name, value }) => `${name}: ${value}`} outerRadius={80} fill="#8884d8" dataKey="value">
                  {riskData.map((entry) => (<Cell key={entry.id} fill={entry.color} />))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '0.5rem' }} labelStyle={{ color: '#fff' }} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[250px] flex items-center justify-center text-gray-500">No risk data available</div>
          )}
        </div>
      </motion.div>

      <motion.div
        className="bg-gray-900 rounded-lg border border-gray-800 p-6 overflow-hidden group cursor-pointer relative"
        whileHover={{ borderColor: '#22c55e', transition: { duration: 0.3 } }}
      >
        <motion.div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <h3 className="text-lg font-semibold text-white mb-4 relative z-10">Transaction Types</h3>
        <div className="relative z-10">
          {typeData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={typeData} cx="50%" cy="50%" labelLine={false} label={({ name, value }) => `${name}: ${value}`} outerRadius={80} fill="#8884d8" dataKey="value">
                  {typeData.map((entry) => (<Cell key={entry.id} fill={entry.color} />))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '0.5rem' }} labelStyle={{ color: '#fff' }} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[250px] flex items-center justify-center text-gray-500">No transaction data available</div>
          )}
        </div>
      </motion.div>

      <motion.div
        className="bg-gray-900 rounded-lg border border-gray-800 p-6 overflow-hidden group cursor-pointer relative"
        whileHover={{ borderColor: '#f59e0b', transition: { duration: 0.3 } }}
      >
        <motion.div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <h3 className="text-lg font-semibold text-white mb-4 relative z-10">Fraud Rules Triggered</h3>
        <div className="relative z-10">
          {ruleData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={ruleData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="name" stroke="#9ca3af" tick={{ fill: '#9ca3af', fontSize: 11 }} angle={-45} textAnchor="end" height={80} />
                <YAxis stroke="#9ca3af" tick={{ fill: '#9ca3af' }} />
                <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '0.5rem' }} labelStyle={{ color: '#fff' }} />
                <Bar dataKey="count" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[250px] flex items-center justify-center text-gray-500">No fraud alerts detected yet</div>
          )}
        </div>
      </motion.div>

      <motion.div
        className="bg-gray-900 rounded-lg border border-gray-800 p-6 overflow-hidden group cursor-pointer relative"
        whileHover={{ borderColor: '#ef4444', transition: { duration: 0.3 } }}
      >
        <motion.div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <h3 className="text-lg font-semibold text-white mb-4 relative z-10">Recent Transaction Timeline</h3>
        <div className="relative z-10">
          {timelineData.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={timelineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="name" stroke="#9ca3af" tick={{ fill: '#9ca3af' }} />
                <YAxis stroke="#9ca3af" tick={{ fill: '#9ca3af' }} />
                <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '0.5rem' }} labelStyle={{ color: '#fff' }} />
                <Legend />
                <Line type="monotone" dataKey="amount" stroke="#3b82f6" name="Amount" strokeWidth={2} />
                <Line type="monotone" dataKey="suspicious" stroke="#ef4444" name="Suspicious" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[250px] flex items-center justify-center text-gray-500">No transaction data available</div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
