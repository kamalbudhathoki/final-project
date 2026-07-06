// ============================================================
// MOCK DATA - Rural Banking Platform
// ============================================================

export const ROLES = {
  ADMIN: 'admin',
  MANAGER: 'manager',
  STAFF: 'staff',
};

// ─── USERS ───────────────────────────────────────────────────
export const users = [
  { id: 'U001', name: 'Rajendra Sharma', email: 'admin@saharabank.com', password: 'admin123', role: ROLES.ADMIN, branch: 'Head Office', avatar: 'RS', phone: '9841000001', status: 'active', joinDate: '2022-01-15' },
  { id: 'U002', name: 'Sunita Thapa', email: 'manager@saharabank.com', password: 'manager123', role: ROLES.MANAGER, branch: 'Pokhara Branch', avatar: 'ST', phone: '9841000002', status: 'active', joinDate: '2022-03-20' },
  { id: 'U003', name: 'Bishal Karki', email: 'staff@saharabank.com', password: 'staff123', role: ROLES.STAFF, branch: 'Chitwan Branch', avatar: 'BK', phone: '9841000003', status: 'active', joinDate: '2022-06-10' },
  { id: 'U004', name: 'Mina Gurung', email: 'mina@saharabank.com', password: 'staff123', role: ROLES.STAFF, branch: 'Pokhara Branch', avatar: 'MG', phone: '9841000004', status: 'active', joinDate: '2023-01-05' },
  { id: 'U005', name: 'Prakash Adhikari', email: 'prakash@saharabank.com', password: 'manager123', role: ROLES.MANAGER, branch: 'Chitwan Branch', avatar: 'PA', phone: '9841000005', status: 'inactive', joinDate: '2022-09-12' },
];

// ─── BRANCHES ────────────────────────────────────────────────
export const branches = [
  { id: 'B001', name: 'Head Office', location: 'Kathmandu, Bagmati', manager: 'Rajendra Sharma', phone: '01-4200001', established: '2018-01-01', status: 'active', customers: 1240, accounts: 1580, loans: 342 },
  { id: 'B002', name: 'Pokhara Branch', location: 'Pokhara, Gandaki', manager: 'Sunita Thapa', phone: '061-520002', established: '2019-03-15', status: 'active', customers: 870, accounts: 1020, loans: 198 },
  { id: 'B003', name: 'Chitwan Branch', location: 'Bharatpur, Bagmati', manager: 'Prakash Adhikari', phone: '056-530003', established: '2020-07-01', status: 'active', customers: 640, accounts: 780, loans: 145 },
  { id: 'B004', name: 'Butwal Branch', location: 'Butwal, Lumbini', manager: 'TBD', phone: '071-540004', established: '2022-01-10', status: 'active', customers: 320, accounts: 390, loans: 67 },
  { id: 'B005', name: 'Dharan Branch', location: 'Dharan, Koshi', manager: 'TBD', phone: '025-550005', established: '2023-06-01', status: 'inactive', customers: 120, accounts: 145, loans: 22 },
];

// ─── CUSTOMERS ───────────────────────────────────────────────
export const customers = [
  { id: 'C001', name: 'Hari Prasad Acharya', phone: '9841100001', email: 'hari@gmail.com', address: 'Lamjung, Gandaki', branch: 'Pokhara Branch', gender: 'Male', dob: '1985-04-12', citizenshipNo: 'LP-123456', joinDate: '2020-02-15', status: 'active', photo: null, whatsapp: '9841100001', smsEnabled: true },
  { id: 'C002', name: 'Sarita Devi Poudel', phone: '9841100002', email: 'sarita@gmail.com', address: 'Kaski, Gandaki', branch: 'Pokhara Branch', gender: 'Female', dob: '1990-08-22', citizenshipNo: 'KS-234567', joinDate: '2020-05-10', status: 'active', photo: null, whatsapp: '9841100002', smsEnabled: true },
  { id: 'C003', name: 'Krishna Bahadur Tamang', phone: '9841100003', email: '', address: 'Sindhupalchok, Bagmati', branch: 'Head Office', gender: 'Male', dob: '1978-11-30', citizenshipNo: 'SP-345678', joinDate: '2019-08-01', status: 'active', photo: null, whatsapp: '', smsEnabled: true },
  { id: 'C004', name: 'Laxmi Kumari Shrestha', phone: '9841100004', email: 'laxmi@yahoo.com', address: 'Chitwan, Bagmati', branch: 'Chitwan Branch', gender: 'Female', dob: '1992-03-18', citizenshipNo: 'CT-456789', joinDate: '2021-01-20', status: 'active', photo: null, whatsapp: '9841100004', smsEnabled: false },
  { id: 'C005', name: 'Ram Narayan Yadav', phone: '9841100005', email: '', address: 'Sarlahi, Madhesh', branch: 'Head Office', gender: 'Male', dob: '1975-07-05', citizenshipNo: 'SR-567890', joinDate: '2019-12-10', status: 'active', photo: null, whatsapp: '', smsEnabled: true },
  { id: 'C006', name: 'Gita Rana Magar', phone: '9841100006', email: 'gita@gmail.com', address: 'Palpa, Lumbini', branch: 'Butwal Branch', gender: 'Female', dob: '1988-12-25', citizenshipNo: 'PA-678901', joinDate: '2022-03-08', status: 'inactive', photo: null, whatsapp: '9841100006', smsEnabled: true },
  { id: 'C007', name: 'Surya Prasad Bhandari', phone: '9841100007', email: '', address: 'Dharan, Koshi', branch: 'Dharan Branch', gender: 'Male', dob: '1982-05-14', citizenshipNo: 'DH-789012', joinDate: '2023-07-01', status: 'active', photo: null, whatsapp: '', smsEnabled: false },
  { id: 'C008', name: 'Parbati Bhattarai', phone: '9841100008', email: 'parbati@gmail.com', address: 'Pokhara, Gandaki', branch: 'Pokhara Branch', gender: 'Female', dob: '1995-09-10', citizenshipNo: 'KS-890123', joinDate: '2023-02-14', status: 'active', photo: null, whatsapp: '9841100008', smsEnabled: true },
];

// ─── ACCOUNTS ────────────────────────────────────────────────
export const accounts = [
  { id: 'A001', accountNo: 'SAV-001-0001', customerId: 'C001', customerName: 'Hari Prasad Acharya', type: 'Savings', branch: 'Pokhara Branch', balance: 45200, openDate: '2020-02-15', status: 'active', interestRate: 6.0 },
  { id: 'A002', accountNo: 'SAV-001-0002', customerId: 'C002', customerName: 'Sarita Devi Poudel', type: 'Savings', branch: 'Pokhara Branch', balance: 128500, openDate: '2020-05-10', status: 'active', interestRate: 6.0 },
  { id: 'A003', accountNo: 'CUR-001-0003', customerId: 'C003', customerName: 'Krishna Bahadur Tamang', type: 'Current', branch: 'Head Office', balance: 320000, openDate: '2019-08-01', status: 'active', interestRate: 2.0 },
  { id: 'A004', accountNo: 'SAV-002-0004', customerId: 'C004', customerName: 'Laxmi Kumari Shrestha', type: 'Savings', branch: 'Chitwan Branch', balance: 18700, openDate: '2021-01-20', status: 'active', interestRate: 6.0 },
  { id: 'A005', accountNo: 'FD-001-0005', customerId: 'C005', customerName: 'Ram Narayan Yadav', type: 'Fixed Deposit', branch: 'Head Office', balance: 500000, openDate: '2019-12-10', status: 'active', interestRate: 10.5 },
  { id: 'A006', accountNo: 'SAV-003-0006', customerId: 'C006', customerName: 'Gita Rana Magar', type: 'Savings', branch: 'Butwal Branch', balance: 5400, openDate: '2022-03-08', status: 'frozen', interestRate: 6.0 },
  { id: 'A007', accountNo: 'SAV-004-0007', customerId: 'C007', customerName: 'Surya Prasad Bhandari', type: 'Savings', branch: 'Dharan Branch', balance: 22100, openDate: '2023-07-01', status: 'active', interestRate: 6.0 },
  { id: 'A008', accountNo: 'SAV-001-0008', customerId: 'C008', customerName: 'Parbati Bhattarai', type: 'Savings', branch: 'Pokhara Branch', balance: 67800, openDate: '2023-02-14', status: 'active', interestRate: 6.0 },
  { id: 'A009', accountNo: 'CUR-001-0009', customerId: 'C001', customerName: 'Hari Prasad Acharya', type: 'Current', branch: 'Pokhara Branch', balance: 15000, openDate: '2021-06-01', status: 'active', interestRate: 2.0 },
];

// ─── TRANSACTIONS ─────────────────────────────────────────────
export const transactions = [
  { id: 'T001', txnNo: 'TXN202406001', accountNo: 'SAV-001-0001', accountId: 'A001', customerId: 'C001', customerName: 'Hari Prasad Acharya', type: 'Deposit', amount: 10000, balance: 45200, date: '2024-06-28', time: '09:15', branch: 'Pokhara Branch', staff: 'Mina Gurung', remarks: 'Cash deposit', status: 'completed' },
  { id: 'T002', txnNo: 'TXN202406002', accountNo: 'SAV-001-0002', accountId: 'A002', customerId: 'C002', customerName: 'Sarita Devi Poudel', type: 'Withdrawal', amount: 5000, balance: 128500, date: '2024-06-28', time: '10:30', branch: 'Pokhara Branch', staff: 'Mina Gurung', remarks: 'Cash withdrawal', status: 'completed' },
  { id: 'T003', txnNo: 'TXN202406003', accountNo: 'CUR-001-0003', accountId: 'A003', customerId: 'C003', customerName: 'Krishna Bahadur Tamang', type: 'Deposit', amount: 50000, balance: 320000, date: '2024-06-27', time: '11:00', branch: 'Head Office', staff: 'Bishal Karki', remarks: 'Business deposit', status: 'completed' },
  { id: 'T004', txnNo: 'TXN202406004', accountNo: 'SAV-002-0004', accountId: 'A004', customerId: 'C004', customerName: 'Laxmi Kumari Shrestha', type: 'Withdrawal', amount: 2000, balance: 18700, date: '2024-06-27', time: '14:20', branch: 'Chitwan Branch', staff: 'Bishal Karki', remarks: 'Cash withdrawal', status: 'completed' },
  { id: 'T005', txnNo: 'TXN202406005', accountNo: 'SAV-001-0001', accountId: 'A001', customerId: 'C001', customerName: 'Hari Prasad Acharya', type: 'Transfer', amount: 3000, balance: 35200, date: '2024-06-26', time: '09:45', branch: 'Pokhara Branch', staff: 'Mina Gurung', remarks: 'Transfer to A009', status: 'completed' },
  { id: 'T006', txnNo: 'TXN202406006', accountNo: 'SAV-001-0008', accountId: 'A008', customerId: 'C008', customerName: 'Parbati Bhattarai', type: 'Deposit', amount: 25000, balance: 67800, date: '2024-06-26', time: '15:00', branch: 'Pokhara Branch', staff: 'Mina Gurung', remarks: 'Cash deposit', status: 'completed' },
  { id: 'T007', txnNo: 'TXN202406007', accountNo: 'SAV-004-0007', accountId: 'A007', customerId: 'C007', customerName: 'Surya Prasad Bhandari', type: 'Deposit', amount: 8000, balance: 22100, date: '2024-06-25', time: '10:10', branch: 'Dharan Branch', staff: 'Rajendra Sharma', remarks: 'Cash deposit', status: 'completed' },
  { id: 'T008', txnNo: 'TXN202406008', accountNo: 'FD-001-0005', accountId: 'A005', customerId: 'C005', customerName: 'Ram Narayan Yadav', type: 'Interest Credit', amount: 4375, balance: 500000, date: '2024-06-25', time: '08:00', branch: 'Head Office', staff: 'System', remarks: 'Monthly interest credit', status: 'completed' },
  { id: 'T009', txnNo: 'TXN202406009', accountNo: 'SAV-001-0002', accountId: 'A002', customerId: 'C002', customerName: 'Sarita Devi Poudel', type: 'Deposit', amount: 15000, balance: 133500, date: '2024-06-24', time: '11:30', branch: 'Pokhara Branch', staff: 'Mina Gurung', remarks: 'Salary deposit', status: 'completed' },
  { id: 'T010', txnNo: 'TXN202406010', accountNo: 'CUR-001-0003', accountId: 'A003', customerId: 'C003', customerName: 'Krishna Bahadur Tamang', type: 'Withdrawal', amount: 100000, balance: 270000, date: '2024-06-24', time: '13:00', branch: 'Head Office', staff: 'Bishal Karki', remarks: 'Business expense', status: 'completed' },
];

// ─── LOANS ────────────────────────────────────────────────────
export const loans = [
  { id: 'L001', loanNo: 'LN-2024-001', customerId: 'C001', customerName: 'Hari Prasad Acharya', accountNo: 'SAV-001-0001', type: 'Agriculture', amount: 100000, disbursed: 100000, outstanding: 72000, interestRate: 12, tenure: 24, emiAmount: 4707, status: 'active', applyDate: '2023-01-10', approveDate: '2023-01-15', disbursedDate: '2023-01-20', nextEmiDate: '2024-07-20', paidEmis: 17, totalEmis: 24, approvedBy: 'Sunita Thapa', branch: 'Pokhara Branch', purpose: 'Purchase of farm equipment and seeds' },
  { id: 'L002', loanNo: 'LN-2024-002', customerId: 'C002', customerName: 'Sarita Devi Poudel', accountNo: 'SAV-001-0002', type: 'Business', amount: 250000, disbursed: 250000, outstanding: 195000, interestRate: 14, tenure: 36, emiAmount: 8548, status: 'active', applyDate: '2023-06-01', approveDate: '2023-06-10', disbursedDate: '2023-06-15', nextEmiDate: '2024-07-15', paidEmis: 12, totalEmis: 36, approvedBy: 'Sunita Thapa', branch: 'Pokhara Branch', purpose: 'Small grocery business expansion' },
  { id: 'L003', loanNo: 'LN-2024-003', customerId: 'C003', customerName: 'Krishna Bahadur Tamang', accountNo: 'CUR-001-0003', type: 'Housing', amount: 500000, disbursed: 500000, outstanding: 0, interestRate: 11, tenure: 60, emiAmount: 10871, status: 'closed', applyDate: '2019-01-05', approveDate: '2019-01-20', disbursedDate: '2019-02-01', nextEmiDate: null, paidEmis: 60, totalEmis: 60, approvedBy: 'Rajendra Sharma', branch: 'Head Office', purpose: 'Home renovation' },
  { id: 'L004', loanNo: 'LN-2024-004', customerId: 'C004', customerName: 'Laxmi Kumari Shrestha', accountNo: 'SAV-002-0004', type: 'Personal', amount: 50000, disbursed: 0, outstanding: 0, interestRate: 16, tenure: 12, emiAmount: 4533, status: 'pending', applyDate: '2024-06-20', approveDate: null, disbursedDate: null, nextEmiDate: null, paidEmis: 0, totalEmis: 12, approvedBy: null, branch: 'Chitwan Branch', purpose: 'Medical expenses' },
  { id: 'L005', loanNo: 'LN-2024-005', customerId: 'C005', customerName: 'Ram Narayan Yadav', accountNo: 'FD-001-0005', type: 'Agriculture', amount: 75000, disbursed: 0, outstanding: 0, interestRate: 12, tenure: 18, emiAmount: 4722, status: 'rejected', applyDate: '2024-05-15', approveDate: null, disbursedDate: null, nextEmiDate: null, paidEmis: 0, totalEmis: 18, approvedBy: 'Rajendra Sharma', branch: 'Head Office', purpose: 'Irrigation system setup', rejectionReason: 'Insufficient collateral documentation' },
  { id: 'L006', loanNo: 'LN-2024-006', customerId: 'C007', customerName: 'Surya Prasad Bhandari', accountNo: 'SAV-004-0007', type: 'Business', amount: 150000, disbursed: 0, outstanding: 0, interestRate: 14, tenure: 24, emiAmount: 7237, status: 'pending', applyDate: '2024-06-25', approveDate: null, disbursedDate: null, nextEmiDate: null, paidEmis: 0, totalEmis: 24, approvedBy: null, branch: 'Dharan Branch', purpose: 'Tea shop setup' },
];

// ─── LOAN REPAYMENTS ─────────────────────────────────────────
export const loanRepayments = [
  { id: 'R001', loanId: 'L001', loanNo: 'LN-2024-001', amount: 4707, date: '2024-06-20', type: 'EMI', staff: 'Mina Gurung', status: 'paid' },
  { id: 'R002', loanId: 'L001', loanNo: 'LN-2024-001', amount: 4707, date: '2024-05-20', type: 'EMI', staff: 'Mina Gurung', status: 'paid' },
  { id: 'R003', loanId: 'L002', loanNo: 'LN-2024-002', amount: 8548, date: '2024-06-15', type: 'EMI', staff: 'Mina Gurung', status: 'paid' },
  { id: 'R004', loanId: 'L002', loanNo: 'LN-2024-002', amount: 8548, date: '2024-05-15', type: 'EMI', staff: 'Mina Gurung', status: 'paid' },
];

// ─── SMS LOGS ─────────────────────────────────────────────────
export const smsLogs = [
  { id: 'SMS001', phone: '9841100001', customerName: 'Hari Prasad Acharya', command: 'BAL SAV-001-0001', response: 'Dear Hari, Your A/C SAV-001-0001 Balance: NPR 45,200.00. - Sahara Bank', date: '2024-06-28', time: '08:30', status: 'delivered' },
  { id: 'SMS002', phone: '9841100002', customerName: 'Sarita Devi Poudel', command: 'MINI SAV-001-0002', response: 'Mini Statement: 1) +15000 Dep 24Jun | 2) -5000 WD 28Jun | 3) +25000 Dep 26Jun. Bal: NPR 128,500', date: '2024-06-28', time: '09:10', status: 'delivered' },
  { id: 'SMS003', phone: '9841100003', customerName: 'Krishna Bahadur Tamang', command: 'LOAN LN-2024-001', response: 'Loan LN-2024-001 Outstanding: NPR 72,000. Next EMI: NPR 4,707 on 20 Jul 2024. - Sahara Bank', date: '2024-06-27', time: '14:00', status: 'delivered' },
  { id: 'SMS004', phone: '9841100001', customerName: 'Hari Prasad Acharya', command: 'BAL SAV-001-0001', response: 'Dear Hari, Your A/C SAV-001-0001 Balance: NPR 35,200.00. - Sahara Bank', date: '2024-06-26', time: '11:00', status: 'delivered' },
  { id: 'SMS005', phone: '9841100008', customerName: 'Parbati Bhattarai', command: 'MINI SAV-001-0008', response: 'Mini Statement: 1) +25000 Dep 26Jun. Bal: NPR 67,800. - Sahara Bank', date: '2024-06-26', time: '16:00', status: 'failed' },
];

// ─── WHATSAPP LOGS ────────────────────────────────────────────
export const whatsappLogs = [
  { id: 'WA001', phone: '9841100001', customerName: 'Hari Prasad Acharya', message: 'BALANCE', response: '🏦 *Sahara Bank*\nDear Hari,\n\nAccount: SAV-001-0001\nType: Savings\nAvailable Balance: *NPR 45,200.00*\n\nDate: 28 Jun 2024 | 08:35 AM', date: '2024-06-28', time: '08:35', status: 'sent' },
  { id: 'WA002', phone: '9841100002', customerName: 'Sarita Devi Poudel', message: 'MINISTATEMENT', response: '🏦 *Mini Statement*\nAccount: SAV-001-0002\n\n1. +NPR 15,000 (Deposit) 24 Jun\n2. -NPR 5,000 (Withdrawal) 28 Jun\n\nCurrent Bal: *NPR 128,500*', date: '2024-06-28', time: '10:15', status: 'sent' },
  { id: 'WA003', phone: '9841100004', customerName: 'Laxmi Kumari Shrestha', message: 'LOAN', response: '🏦 *Loan Details*\nLoan: LN-2024-002\nOutstanding: NPR 195,000\nNext EMI: NPR 8,548 on 15 Jul 2024\n\nFor support: 061-520002', date: '2024-06-27', time: '09:00', status: 'sent' },
  { id: 'WA004', phone: '9841100008', customerName: 'Parbati Bhattarai', message: 'BALANCE', response: '🏦 *Sahara Bank*\nDear Parbati,\n\nAccount: SAV-001-0008\nAvailable Balance: *NPR 67,800.00*', date: '2024-06-26', time: '15:30', status: 'sent' },
];

// ─── PENDING SYNC QUEUE ───────────────────────────────────────
export const pendingSyncQueue = [
  { id: 'SYNC001', type: 'Transaction', description: 'Deposit - C008 - NPR 5,000', createdAt: '2024-06-28T08:00:00', status: 'pending' },
  { id: 'SYNC002', type: 'Customer Update', description: 'Update phone - C003', createdAt: '2024-06-28T08:05:00', status: 'pending' },
];

// ─── MONTHLY CHART DATA ───────────────────────────────────────
export const monthlyTransactionData = [
  { month: 'Jan', deposits: 1250000, withdrawals: 980000, transfers: 320000 },
  { month: 'Feb', deposits: 1420000, withdrawals: 1100000, transfers: 280000 },
  { month: 'Mar', deposits: 1680000, withdrawals: 1250000, transfers: 410000 },
  { month: 'Apr', deposits: 1520000, withdrawals: 1150000, transfers: 350000 },
  { month: 'May', deposits: 1890000, withdrawals: 1380000, transfers: 490000 },
  { month: 'Jun', deposits: 2100000, withdrawals: 1520000, transfers: 520000 },
];

export const loanPortfolioData = [
  { name: 'Agriculture', value: 35, color: '#10B981' },
  { name: 'Business', value: 30, color: '#2563EB' },
  { name: 'Housing', value: 20, color: '#F59E0B' },
  { name: 'Personal', value: 15, color: '#8B5CF6' },
];

export const branchPerformanceData = [
  { branch: 'Head Office', customers: 1240, accounts: 1580, loans: 342 },
  { branch: 'Pokhara', customers: 870, accounts: 1020, loans: 198 },
  { branch: 'Chitwan', customers: 640, accounts: 780, loans: 145 },
  { branch: 'Butwal', customers: 320, accounts: 390, loans: 67 },
  { branch: 'Dharan', customers: 120, accounts: 145, loans: 22 },
];

export const DEMO_CREDENTIALS = [
  { role: 'Admin', email: 'admin@saharabank.com', password: 'admin123', color: '#EF4444' },
  { role: 'Manager', email: 'manager@saharabank.com', password: 'manager123', color: '#F59E0B' },
  { role: 'Staff', email: 'staff@saharabank.com', password: 'staff123', color: '#10B981' },
];
