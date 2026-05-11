export interface Transaction {
  id: string;
  customerId: string;
  customerName: string;
  amount: number;
  type: 'DEPOSIT' | 'WITHDRAWAL' | 'TRANSFER';
  timestamp: Date;
  success: boolean;
  destination?: string;
  location: string;
  device: string;
  ipAddress: string;
}

export interface Alert {
  id: string;
  transactionId: string;
  customerId: string;
  ruleName: string;
  riskScore: number;
  detectedAt: Date;
  description: string;
}

export interface FraudRule {
  name: string;
  detect: (transaction: Transaction, history: Transaction[]) => boolean;
  riskScore: number;
  description: string;
}

// Fraud Detection Rules (implementing polymorphism concept)
const UnusualAmountRule: FraudRule = {
  name: 'Unusual Amount',
  riskScore: 70,
  description: 'Transaction amount exceeds 3x customer average',
  detect: (transaction, history) => {
    const customerHistory = history.filter(t => t.customerId === transaction.customerId);
    if (customerHistory.length < 3) return false;

    const avgAmount = customerHistory.reduce((sum, t) => sum + t.amount, 0) / customerHistory.length;
    return transaction.amount > avgAmount * 3;
  }
};

const RepeatedFailureRule: FraudRule = {
  name: 'Repeated Failed Attempts',
  riskScore: 85,
  description: '3+ failed transactions within 30 minutes',
  detect: (transaction, history) => {
    if (transaction.success) return false;

    const thirtyMinutesAgo = new Date(transaction.timestamp.getTime() - 30 * 60000);
    const recentFailures = history.filter(t =>
      t.customerId === transaction.customerId &&
      !t.success &&
      t.timestamp >= thirtyMinutesAgo
    );

    return recentFailures.length >= 3;
  }
};

const AbnormalTransferPatternRule: FraudRule = {
  name: 'Abnormal Transfer Pattern',
  riskScore: 90,
  description: '5+ transfers within 1 hour',
  detect: (transaction, history) => {
    if (transaction.type !== 'TRANSFER') return false;

    const oneHourAgo = new Date(transaction.timestamp.getTime() - 60 * 60000);
    const recentTransfers = history.filter(t =>
      t.customerId === transaction.customerId &&
      t.type === 'TRANSFER' &&
      t.timestamp >= oneHourAgo
    );

    return recentTransfers.length >= 5;
  }
};

const VelocityCheckRule: FraudRule = {
  name: 'High Velocity',
  riskScore: 95,
  description: 'Total transaction volume exceeds $50,000 in 24 hours',
  detect: (transaction, history) => {
    const last24Hours = new Date(transaction.timestamp.getTime() - 24 * 60 * 60000);
    const recentTransactions = history.filter(t =>
      t.customerId === transaction.customerId &&
      t.timestamp >= last24Hours
    );

    const totalAmount = recentTransactions.reduce((sum, t) => sum + t.amount, 0) + transaction.amount;
    return totalAmount > 50000;
  }
};

const LargeWithdrawalRule: FraudRule = {
  name: 'Large Withdrawal',
  riskScore: 75,
  description: 'Single withdrawal exceeds $10,000',
  detect: (transaction) => {
    return transaction.type === 'WITHDRAWAL' && transaction.amount > 10000;
  }
};

const OffHoursActivityRule: FraudRule = {
  name: 'Off-Hours Activity',
  riskScore: 65,
  description: 'Transaction between 2 AM - 5 AM',
  detect: (transaction) => {
    const hour = transaction.timestamp.getHours();
    return hour >= 2 && hour < 5;
  }
};

const LocationMismatchRule: FraudRule = {
  name: 'Location Mismatch',
  riskScore: 88,
  description: 'Transaction from unusual location (different city)',
  detect: (transaction, history) => {
    const customerHistory = history.filter(t =>
      t.customerId === transaction.customerId &&
      t.success
    );

    if (customerHistory.length < 3) return false;

    // Get most common location
    const locationCounts = customerHistory.reduce((acc, t) => {
      acc[t.location] = (acc[t.location] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const usualLocation = Object.entries(locationCounts)
      .sort(([, a], [, b]) => b - a)[0]?.[0];

    return usualLocation && transaction.location !== usualLocation;
  }
};

const MultipleFailedLoginsRule: FraudRule = {
  name: 'Multiple Failed Logins',
  riskScore: 92,
  description: 'Multiple failed login attempts detected before transaction',
  detect: (transaction) => {
    const profile = customerProfiles.get(transaction.customerId);
    if (!profile) return false;

    // If there were 3+ failed attempts in last 10 minutes
    return profile.failedLoginAttempts >= 3;
  }
};

const SuddenHighValueRule: FraudRule = {
  name: 'Sudden High Value',
  riskScore: 85,
  description: 'Transaction amount significantly higher than usual pattern',
  detect: (transaction, history) => {
    const customerHistory = history.filter(t => t.customerId === transaction.customerId);
    if (customerHistory.length < 5) return false;

    const avgAmount = customerHistory.reduce((sum, t) => sum + t.amount, 0) / customerHistory.length;

    // If transaction is more than 10x average (like ₹5000 → ₹250000)
    return transaction.amount > avgAmount * 10;
  }
};

// All fraud detection rules (like real SBI/HDFC systems)
const fraudRules: FraudRule[] = [
  LocationMismatchRule,          // 🔥 Most important - unusual location
  MultipleFailedLoginsRule,       // 🔥 Failed login attempts
  SuddenHighValueRule,            // 🔥 Like ₹5K → ₹2.5L scenario
  VelocityCheckRule,
  AbnormalTransferPatternRule,
  RepeatedFailureRule,
  LargeWithdrawalRule,
  UnusualAmountRule,
  OffHoursActivityRule
];

// Mock data generators - Indian Banking Context
const customerNames = [
  'Rajesh Kumar', 'Priya Sharma', 'Amit Patel', 'Sneha Singh', 'Rahul Verma',
  'Anjali Reddy', 'Vikram Desai', 'Kavita Nair', 'Sanjay Gupta', 'Neha Mehta',
  'Arjun Iyer', 'Pooja Joshi', 'Rohit Shah', 'Divya Pillai', 'Karthik Rao'
];

const indianCities = [
  'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai',
  'Kolkata', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow',
  'Chandigarh', 'Kochi', 'Indore', 'Nagpur', 'Surat'
];

const destinations = [
  'Savings Account', 'Current Account', 'Fixed Deposit', 'NEFT Transfer',
  'RTGS Transfer', 'IMPS Transfer', 'UPI Payment', 'ATM Withdrawal',
  'Bill Payment', 'Mutual Fund', 'Merchant Payment'
];

const devices = [
  'Mobile App - Android', 'Mobile App - iOS', 'Internet Banking - Chrome',
  'Internet Banking - Firefox', 'ATM - SBI', 'ATM - HDFC', 'Branch Counter'
];

// Customer profiles to track typical behavior
interface CustomerProfile {
  customerId: string;
  name: string;
  usualLocation: string;
  avgAmount: number;
  failedLoginAttempts: number;
  lastLoginTime: Date | null;
}

const customerProfiles: Map<string, CustomerProfile> = new Map();

function getOrCreateCustomerProfile(customerId: string, customerName: string): CustomerProfile {
  if (!customerProfiles.has(customerId)) {
    customerProfiles.set(customerId, {
      customerId,
      name: customerName,
      usualLocation: indianCities[Math.floor(Math.random() * indianCities.length)],
      avgAmount: Math.floor(Math.random() * 10000) + 2000, // Usual transaction: ₹2K-12K
      failedLoginAttempts: 0,
      lastLoginTime: null
    });
  }
  return customerProfiles.get(customerId)!;
}

export function generateMockTransaction(): Transaction {
  const customerId = `CUST${Math.floor(Math.random() * 15) + 1000}`;
  const customerName = customerNames[Math.floor(Math.random() * customerNames.length)];
  const profile = getOrCreateCustomerProfile(customerId, customerName);

  const types: Transaction['type'][] = ['DEPOSIT', 'WITHDRAWAL', 'TRANSFER'];
  const type = types[Math.floor(Math.random() * types.length)];

  // Simulate realistic Indian banking scenarios
  const isSuspicious = Math.random() < 0.18; // 18% chance of suspicious activity

  let amount: number;
  let location: string;
  let success: boolean;

  if (isSuspicious) {
    // Simulate different fraud scenarios
    const fraudType = Math.random();

    if (fraudType < 0.3) {
      // Scenario 1: SBI/HDFC style - High amount from different location
      amount = Math.floor(Math.random() * 250000) + 100000; // ₹1L - ₹3.5L
      location = indianCities.filter(city => city !== profile.usualLocation)[
        Math.floor(Math.random() * (indianCities.length - 1))
      ];
      success = Math.random() > 0.3; // May fail

      // Simulate failed login attempts
      if (Math.random() < 0.6) {
        profile.failedLoginAttempts = Math.floor(Math.random() * 5) + 3;
      }
    } else if (fraudType < 0.6) {
      // Scenario 2: Multiple small transactions (velocity)
      amount = Math.floor(Math.random() * 15000) + 5000;
      location = Math.random() < 0.7 ? profile.usualLocation :
        indianCities[Math.floor(Math.random() * indianCities.length)];
      success = true;
    } else {
      // Scenario 3: Large withdrawal after failed attempts
      amount = Math.floor(Math.random() * 50000) + 20000;
      location = profile.usualLocation;
      success = false;
      profile.failedLoginAttempts = Math.floor(Math.random() * 4) + 2;
    }
  } else {
    // Normal transaction - usual location, usual amount
    amount = Math.floor(Math.random() * (profile.avgAmount * 1.5)) + 500;
    location = profile.usualLocation;
    success = Math.random() > 0.05; // 95% success

    // Reset failed attempts on successful normal transaction
    if (success && Math.random() < 0.7) {
      profile.failedLoginAttempts = 0;
    }
  }

  return {
    id: `TXN${Date.now()}${Math.random().toString(36).substr(2, 9)}`,
    customerId,
    customerName: profile.name,
    amount,
    type,
    timestamp: new Date(),
    success,
    destination: type === 'TRANSFER' ? destinations[Math.floor(Math.random() * destinations.length)] : undefined,
    location,
    device: devices[Math.floor(Math.random() * devices.length)],
    ipAddress: `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`
  };
}

export function detectFraud(transaction: Transaction, history: Transaction[]): Alert[] {
  const alerts: Alert[] = [];

  for (const rule of fraudRules) {
    if (rule.detect(transaction, history)) {
      alerts.push({
        id: `ALERT${Date.now()}${Math.random().toString(36).substr(2, 9)}`,
        transactionId: transaction.id,
        customerId: transaction.customerId,
        ruleName: rule.name,
        riskScore: rule.riskScore,
        detectedAt: new Date(),
        description: rule.description
      });
    }
  }

  return alerts;
}

export function getRiskLevel(score: number): 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' {
  if (score >= 90) return 'CRITICAL';
  if (score >= 75) return 'HIGH';
  if (score >= 60) return 'MEDIUM';
  return 'LOW';
}
