// Application Data
let appData = {
  "platformInfo": {
    "name": "VJP - Give Money Save Money",
    "tagline": "Peer-to-Peer Lending Platform",
    "teamMembers": ["VALLAVAN.A", "JEGADEESHWAR.M", "PAZHANIPONMANNIKAVEL.M", "VISHWA.S"],
    "projectHead": "Prof. P. Rajamani B.E., M.Sc (IT), M.Phil."
  },
  "users": [
    {"id": 1, "username": "admin", "email": "admin@vjp.com", "password": "admin123", "role": "admin", "name": "System Administrator", "phone": "+91-9876543210", "kycVerified": true, "kycStatus": "completed", "cibilScore": null, "joinDate": "2024-01-01"},
    {"id": 2, "username": "borrower1", "email": "rajesh@example.com", "password": "pass123", "role": "borrower", "name": "Rajesh Kumar", "phone": "+91-9876543211", "kycVerified": true, "kycStatus": "completed", "cibilScore": 720, "panNumber": "ABCDE1234F", "creditScore": 720, "monthlyIncome": 50000, "joinDate": "2024-02-15"},
    {"id": 3, "username": "lender1", "email": "priya@example.com", "password": "pass123", "role": "lender", "name": "Priya Sharma", "phone": "+91-9876543212", "kycVerified": true, "kycStatus": "completed", "cibilScore": 750, "panNumber": "FGHIJ5678K", "investmentCapacity": 200000, "joinDate": "2024-02-20"},
    {"id": 4, "username": "borrower2", "email": "arjun@example.com", "password": "pass123", "role": "borrower", "name": "Arjun Patel", "phone": "+91-9876543213", "kycVerified": false, "kycStatus": "pending", "cibilScore": null, "panNumber": null, "creditScore": 650, "monthlyIncome": 35000, "joinDate": "2024-03-01"},
    {"id": 5, "username": "lender2", "email": "sunita@example.com", "password": "pass123", "role": "lender", "name": "Sunita Reddy", "phone": "+91-9876543214", "kycVerified": false, "kycStatus": "in_progress", "cibilScore": null, "panNumber": null, "investmentCapacity": 150000, "joinDate": "2024-03-05"}
  ],
  "transactions": [
    {"id": 1, "userId": 3, "type": "investment", "amount": 30000, "loanId": 1, "borrowerName": "Rajesh Kumar", "date": "2024-03-15", "status": "completed", "interestRate": 13.0, "tenure": 24},
    {"id": 2, "userId": 3, "type": "investment", "amount": 10000, "loanId": 2, "borrowerName": "Arjun Patel", "date": "2024-03-23", "status": "completed", "interestRate": 10.5, "tenure": 18},
    {"id": 3, "userId": 3, "type": "return", "amount": 1250, "loanId": 1, "borrowerName": "Rajesh Kumar", "date": "2024-04-15", "status": "received", "description": "Monthly return"},
    {"id": 4, "userId": 3, "type": "return", "amount": 580, "loanId": 2, "borrowerName": "Arjun Patel", "date": "2024-04-23", "status": "received", "description": "Monthly return"}
  ],
  "kycTestData": {
    "validPANs": {
      "ABCDE1234F": {"cibilScore": 720, "creditHistory": "Good payment history", "accountsCount": 5, "creditUtilization": "65%"},
      "FGHIJ5678K": {"cibilScore": 750, "creditHistory": "Excellent payment record", "accountsCount": 3, "creditUtilization": "45%"},
      "LMNOP9012Q": {"cibilScore": 580, "creditHistory": "Some delayed payments", "accountsCount": 7, "creditUtilization": "85%"},
      "QRSTU3456V": {"cibilScore": 650, "creditHistory": "Average payment history", "accountsCount": 4, "creditUtilization": "70%"}
    },
    "testOTP": "123456"
  },
  "loanCategories": [
    {"id": 1, "name": "Personal Loan", "minAmount": 5000, "maxAmount": 200000, "baseRate": 12.0},
    {"id": 2, "name": "Business Loan", "minAmount": 25000, "maxAmount": 500000, "baseRate": 14.0},
    {"id": 3, "name": "Education Loan", "minAmount": 10000, "maxAmount": 300000, "baseRate": 10.5},
    {"id": 4, "name": "Medical Emergency", "minAmount": 5000, "maxAmount": 150000, "baseRate": 11.0},
    {"id": 5, "name": "Home Improvement", "minAmount": 15000, "maxAmount": 250000, "baseRate": 13.0}
  ],
  "loanApplications": [
    {"id": 1, "borrowerId": 2, "borrowerName": "Rajesh Kumar", "amount": 50000, "categoryId": 2, "category": "Business Loan", "purpose": "Expand my textile business inventory", "tenure": 24, "interestRate": 13.0, "status": "funded", "fundedAmount": 50000, "requiredAmount": 50000, "appliedDate": "2024-03-10", "approvedDate": "2024-03-12", "fundedDate": "2024-03-15", "riskGrade": "B+", "monthlyEMI": 2430, "lenders": [{"lenderId": 3, "lenderName": "Priya Sharma", "amount": 30000, "date": "2024-03-15"}, {"lenderId": 5, "lenderName": "Sunita Reddy", "amount": 20000, "date": "2024-03-15"}]},
    {"id": 2, "borrowerId": 4, "borrowerName": "Arjun Patel", "amount": 25000, "categoryId": 3, "category": "Education Loan", "purpose": "Complete my MBA program", "tenure": 18, "interestRate": 10.5, "status": "partially_funded", "fundedAmount": 15000, "requiredAmount": 25000, "appliedDate": "2024-03-20", "approvedDate": "2024-03-22", "riskGrade": "B", "monthlyEMI": 1520, "lenders": [{"lenderId": 3, "lenderName": "Priya Sharma", "amount": 10000, "date": "2024-03-23"}]},
    {"id": 3, "borrowerId": 2, "borrowerName": "Rajesh Kumar", "amount": 75000, "categoryId": 1, "category": "Personal Loan", "purpose": "Home renovation and furniture", "tenure": 30, "interestRate": 11.0, "status": "approved", "fundedAmount": 0, "requiredAmount": 75000, "appliedDate": "2024-03-25", "approvedDate": "2024-03-27", "riskGrade": "A", "monthlyEMI": 2450, "lenders": []}
  ],
  "platformStats": {
    "totalLoans": 1250000,
    "totalUsers": 1850,
    "activeBorrowers": 420,
    "activeLenders": 680,
    "averageInterestRate": 12.8,
    "totalInvestments": 980000,
    "successRate": 94.5,
    "kycCompletionRate": 78.2,
    "averageCibilScore": 687
  }
};

// Global Variables
let currentUser = null;
let currentKYCStep = 1;
let selectedLoanForInvestment = null;

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupEventListeners();
    showSection('landing');
    
    // Check if user is already logged in (demo purposes)
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateNavigationForLoggedInUser();
        showDashboardForRole(currentUser.role);
    }
}

function setupEventListeners() {
    // Navigation toggle
    document.getElementById('navToggle').addEventListener('click', toggleMobileNav);
    
    // Login form
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    
    // Register form
    document.getElementById('registerForm').addEventListener('submit', handleRegister);
    
    // Loan application form
    document.getElementById('loanApplicationForm').addEventListener('submit', handleLoanApplication);
    
    // Investment form
    document.getElementById('investmentForm').addEventListener('submit', handleInvestment);
    
    // Loan amount and category change for calculation
    document.getElementById('loanAmount').addEventListener('input', calculateLoanDetails);
    document.getElementById('loanCategory').addEventListener('change', calculateLoanDetails);
    document.getElementById('loanTenure').addEventListener('change', calculateLoanDetails);
    
    // Modal close events
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal(modal.id);
            }
        });
    });
}

// Navigation Functions
function toggleMobileNav() {
    const navMenu = document.getElementById('navMenu');
    navMenu.classList.toggle('active');
}

function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Close mobile nav if open
    document.getElementById('navMenu').classList.remove('active');
}

function updateNavigationForLoggedInUser() {
    document.getElementById('loginLink').style.display = 'none';
    document.getElementById('userMenu').style.display = 'flex';
    document.getElementById('userName').textContent = currentUser.name;
    document.getElementById('userRole').textContent = currentUser.role.toUpperCase();
}

function showDashboardForRole(role) {
    switch(role) {
        case 'admin':
            showSection('adminDashboard');
            loadAdminDashboard();
            break;
        case 'borrower':
            if (!currentUser.kycVerified) {
                showSection('kycSection');
                initializeKYC();
            } else {
                showSection('borrowerDashboard');
                loadBorrowerDashboard();
            }
            break;
        case 'lender':
            if (!currentUser.kycVerified) {
                showSection('kycSection');
                initializeKYC();
            } else {
                showSection('lenderDashboard');
                loadLenderDashboard();
            }
            break;
    }
}

// Authentication Functions
function showLoginModal() {
    document.getElementById('loginModal').classList.remove('hidden');
}

function showRegisterModal() {
    closeModal('loginModal');
    document.getElementById('registerModal').classList.remove('hidden');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.add('hidden');
}

function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;
    const role = document.getElementById('loginRole').value;
    
    // Find user
    const user = appData.users.find(u => 
        (u.username === username || u.email === username) && 
        u.password === password && 
        u.role === role
    );
    
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        
        closeModal('loginModal');
        updateNavigationForLoggedInUser();
        showDashboardForRole(user.role);
        showToast('Login successful!', 'success');
        
        // Clear form
        document.getElementById('loginForm').reset();
    } else {
        showToast('Invalid credentials or role mismatch!', 'error');
    }
}

function handleRegister(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('registerName').value,
        email: document.getElementById('registerEmail').value,
        username: document.getElementById('registerUsername').value,
        phone: document.getElementById('registerPhone').value,
        password: document.getElementById('registerPassword').value,
        role: document.getElementById('registerRole').value
    };
    
    // Check if username/email already exists
    const existingUser = appData.users.find(u => 
        u.username === formData.username || u.email === formData.email
    );
    
    if (existingUser) {
        showToast('Username or email already exists!', 'error');
        return;
    }
    
    // Create new user
    const newUser = {
        id: appData.users.length + 1,
        ...formData,
        kycVerified: false,
        kycStatus: 'pending',
        cibilScore: null,
        joinDate: new Date().toISOString().split('T')[0]
    };
    
    appData.users.push(newUser);
    
    showToast('Registration successful! Please login.', 'success');
    closeModal('registerModal');
    showLoginModal();
    
    // Clear form
    document.getElementById('registerForm').reset();
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    
    document.getElementById('loginLink').style.display = 'block';
    document.getElementById('userMenu').style.display = 'none';
    
    showSection('landing');
    showToast('Logged out successfully!', 'success');
}

// Dashboard Loading Functions
function loadAdminDashboard() {
    // Load stats
    document.getElementById('adminTotalUsers').textContent = appData.platformStats.totalUsers.toLocaleString();
    document.getElementById('adminActiveBorrowers').textContent = appData.platformStats.activeBorrowers;
    document.getElementById('adminActiveLenders').textContent = appData.platformStats.activeLenders;
    document.getElementById('adminKycRate').textContent = appData.platformStats.kycCompletionRate + '%';
    
    // Load recent users
    const usersList = document.getElementById('adminUsersList');
    usersList.innerHTML = '';
    
    appData.users.slice(-10).forEach(user => {
        const userItem = document.createElement('div');
        userItem.className = 'user-item';
        userItem.innerHTML = `
            <div class="user-info-item">
                <div class="user-name-item">${user.name}</div>
                <div class="user-email-item">${user.email} • ${user.role}</div>
            </div>
            <div class="status ${getKYCStatusClass(user.kycStatus)}">${user.kycStatus}</div>
        `;
        usersList.appendChild(userItem);
    });
}

function loadBorrowerDashboard() {
    // Update credit score
    document.getElementById('borrowerCreditScore').textContent = currentUser.creditScore || 'N/A';
    
    // Update KYC status
    const kycStatus = document.getElementById('borrowerKycStatus');
    kycStatus.innerHTML = `<span class="status ${getKYCStatusClass(currentUser.kycStatus)}">${getKYCStatusText(currentUser.kycStatus)}</span>`;
    
    // Load borrower's loans
    const loansList = document.getElementById('borrowerLoans');
    loansList.innerHTML = '';
    
    const borrowerLoans = appData.loanApplications.filter(loan => loan.borrowerId === currentUser.id);
    
    if (borrowerLoans.length === 0) {
        loansList.innerHTML = '<p class="text-center">No loan applications found. Apply for your first loan!</p>';
        return;
    }
    
    borrowerLoans.forEach(loan => {
        const loanItem = document.createElement('div');
        loanItem.className = 'loan-item';
        loanItem.innerHTML = `
            <div class="loan-header">
                <div>
                    <div class="loan-title">${loan.category}</div>
                    <div class="loan-amount">₹${loan.amount.toLocaleString()}</div>
                </div>
                <div class="status ${getLoanStatusClass(loan.status)}">${getLoanStatusText(loan.status)}</div>
            </div>
            <div class="loan-details">
                <div class="loan-detail">
                    <span>Interest Rate</span>
                    <span>${loan.interestRate}%</span>
                </div>
                <div class="loan-detail">
                    <span>Tenure</span>
                    <span>${loan.tenure} months</span>
                </div>
                <div class="loan-detail">
                    <span>Monthly EMI</span>
                    <span>₹${loan.monthlyEMI}</span>
                </div>
                <div class="loan-detail">
                    <span>Risk Grade</span>
                    <span class="risk-grade risk-grade--${loan.riskGrade.toLowerCase().replace('+', '')}">${loan.riskGrade}</span>
                </div>
            </div>
            ${loan.status === 'approved' || loan.status === 'partially_funded' ? `
                <div class="loan-progress">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${(loan.fundedAmount / loan.requiredAmount) * 100}%"></div>
                    </div>
                    <div class="progress-text">
                        <span>₹${loan.fundedAmount.toLocaleString()} funded</span>
                        <span>₹${loan.requiredAmount.toLocaleString()} required</span>
                    </div>
                </div>
            ` : ''}
            <div class="loan-details" style="margin-top: 16px; border-top: 1px solid #e0e0e0; padding-top: 16px;">
                <div style="grid-column: 1 / -1;">
                    <strong>Purpose:</strong> ${loan.purpose}
                </div>
            </div>
        `;
        loansList.appendChild(loanItem);
    });
}

function loadLenderDashboard() {
    // Calculate lender's investment summary
    const lenderTransactions = appData.transactions.filter(t => t.userId === currentUser.id);
    const totalInvested = lenderTransactions.filter(t => t.type === 'investment').reduce((sum, t) => sum + t.amount, 0);
    const totalReturns = lenderTransactions.filter(t => t.type === 'return').reduce((sum, t) => sum + t.amount, 0);
    
    document.getElementById('lenderTotalInvested').textContent = `₹${totalInvested.toLocaleString()}`;
    document.getElementById('lenderMonthlyReturns').textContent = `₹${totalReturns.toLocaleString()}`;
    
    // Load investment opportunities
    loadInvestmentOpportunities();
    
    // Load lender's investments
    loadLenderInvestments();
}

function loadInvestmentOpportunities() {
    const opportunitiesList = document.getElementById('lenderOpportunities');
    opportunitiesList.innerHTML = '';
    
    const availableLoans = appData.loanApplications.filter(loan => 
        loan.status === 'approved' || loan.status === 'partially_funded'
    );
    
    if (availableLoans.length === 0) {
        opportunitiesList.innerHTML = '<p class="text-center">No investment opportunities available.</p>';
        return;
    }
    
    availableLoans.forEach(loan => {
        const remainingAmount = loan.requiredAmount - loan.fundedAmount;
        const loanItem = document.createElement('div');
        loanItem.className = 'loan-item';
        loanItem.innerHTML = `
            <div class="loan-header">
                <div>
                    <div class="loan-title">${loan.borrowerName}</div>
                    <div class="loan-amount">₹${remainingAmount.toLocaleString()}</div>
                </div>
                <div class="risk-grade risk-grade--${loan.riskGrade.toLowerCase().replace('+', '')}">${loan.riskGrade}</div>
            </div>
            <div class="loan-details">
                <div class="loan-detail">
                    <span>Category</span>
                    <span>${loan.category}</span>
                </div>
                <div class="loan-detail">
                    <span>Interest Rate</span>
                    <span>${loan.interestRate}%</span>
                </div>
                <div class="loan-detail">
                    <span>Tenure</span>
                    <span>${loan.tenure} months</span>
                </div>
                <div class="loan-detail">
                    <span>Total Amount</span>
                    <span>₹${loan.requiredAmount.toLocaleString()}</span>
                </div>
            </div>
            <div class="loan-progress">
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${(loan.fundedAmount / loan.requiredAmount) * 100}%"></div>
                </div>
                <div class="progress-text">
                    <span>₹${loan.fundedAmount.toLocaleString()} funded</span>
                    <span>₹${loan.requiredAmount.toLocaleString()} total</span>
                </div>
            </div>
            <div class="loan-actions">
                <button class="btn btn-primary btn-sm" onclick="showInvestmentModal(${loan.id})">
                    <i class="fas fa-plus"></i> Invest
                </button>
            </div>
        `;
        opportunitiesList.appendChild(loanItem);
    });
}

function loadLenderInvestments() {
    const investmentsList = document.getElementById('lenderInvestments');
    investmentsList.innerHTML = '';
    
    const lenderTransactions = appData.transactions.filter(t => 
        t.userId === currentUser.id && t.type === 'investment'
    );
    
    if (lenderTransactions.length === 0) {
        investmentsList.innerHTML = '<p class="text-center">No investments made yet.</p>';
        return;
    }
    
    lenderTransactions.forEach(transaction => {
        const investmentItem = document.createElement('div');
        investmentItem.className = 'investment-item';
        investmentItem.innerHTML = `
            <div class="investment-info">
                <div class="investment-borrower">${transaction.borrowerName}</div>
                <div class="investment-details">${transaction.interestRate}% • ${transaction.tenure} months</div>
                <div class="investment-details">Invested on ${new Date(transaction.date).toLocaleDateString()}</div>
            </div>
            <div class="investment-amount">₹${transaction.amount.toLocaleString()}</div>
        `;
        investmentsList.appendChild(investmentItem);
    });
}

// KYC Functions
function initializeKYC() {
    currentKYCStep = 1;
    updateKYCSteps();
    
    // Pre-fill user information
    if (currentUser) {
        document.getElementById('kycFullName').value = currentUser.name || '';
        document.getElementById('kycPhone').value = currentUser.phone || '';
    }
}

function nextKYCStep(step) {
    if (step === 2) {
        // Validate personal info
        const form = document.getElementById('kycPersonalForm');
        if (!form.checkValidity()) {
            showToast('Please fill all required fields', 'error');
            return;
        }
    }
    
    currentKYCStep = step;
    updateKYCSteps();
}

function updateKYCSteps() {
    // Update step indicators
    document.querySelectorAll('.step').forEach((step, index) => {
        const stepNum = index + 1;
        step.classList.remove('active', 'completed');
        
        if (stepNum === currentKYCStep) {
            step.classList.add('active');
        } else if (stepNum < currentKYCStep) {
            step.classList.add('completed');
        }
    });
    
    // Update step content
    document.querySelectorAll('.kyc-step').forEach((step, index) => {
        step.classList.remove('active');
        if (index + 1 === currentKYCStep) {
            step.classList.add('active');
        }
    });
}

function verifyPAN() {
    const panNumber = document.getElementById('kycPanNumber').value.toUpperCase();
    
    if (!panNumber || panNumber.length !== 10) {
        showToast('Please enter a valid 10-digit PAN number', 'error');
        return;
    }
    
    const panData = appData.kycTestData.validPANs[panNumber];
    const resultDiv = document.getElementById('panVerificationResult');
    
    if (panData) {
        resultDiv.style.display = 'block';
        resultDiv.innerHTML = `
            <h4>PAN Verification Successful</h4>
            <div class="details-grid" style="margin-top: 16px;">
                <div class="detail-item">
                    <span>CIBIL Score</span>
                    <span>${panData.cibilScore}</span>
                </div>
                <div class="detail-item">
                    <span>Credit History</span>
                    <span>${panData.creditHistory}</span>
                </div>
                <div class="detail-item">
                    <span>Accounts Count</span>
                    <span>${panData.accountsCount}</span>
                </div>
                <div class="detail-item">
                    <span>Credit Utilization</span>
                    <span>${panData.creditUtilization}</span>
                </div>
            </div>
            <button type="button" class="btn btn-primary mt-16" onclick="nextKYCStep(3)">Continue to OTP</button>
        `;
        
        // Update user data
        currentUser.panNumber = panNumber;
        currentUser.cibilScore = panData.cibilScore;
        currentUser.creditScore = panData.cibilScore;
    } else {
        showToast('PAN number not found in database. Try: ABCDE1234F, FGHIJ5678K, LMNOP9012Q, or QRSTU3456V', 'error');
    }
}

function sendOTP() {
    showToast('OTP sent to your registered mobile number. Use: 123456', 'info');
}

function verifyOTP() {
    const otp = document.getElementById('kycOtp').value;
    
    if (otp === appData.kycTestData.testOTP) {
        nextKYCStep(4);
        
        // Update user KYC status
        currentUser.kycStatus = 'completed';
        currentUser.kycVerified = true;
        
        // Update user in data
        const userIndex = appData.users.findIndex(u => u.id === currentUser.id);
        if (userIndex !== -1) {
            appData.users[userIndex] = currentUser;
        }
        
        // Update localStorage
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
    } else {
        showToast('Invalid OTP. Please try again. (Use: 123456)', 'error');
    }
}

function completedKYC() {
    showToast('KYC verification completed successfully!', 'success');
    showDashboardForRole(currentUser.role);
}

// Loan Application Functions
function showLoanApplication() {
    document.getElementById('loanApplicationModal').classList.remove('hidden');
}

function calculateLoanDetails() {
    const amount = parseInt(document.getElementById('loanAmount').value);
    const categoryId = parseInt(document.getElementById('loanCategory').value);
    const tenure = parseInt(document.getElementById('loanTenure').value);
    
    if (!amount || !categoryId || !tenure) return;
    
    const category = appData.loanCategories.find(c => c.id === categoryId);
    if (!category) return;
    
    // Validate amount range
    if (amount < category.minAmount || amount > category.maxAmount) {
        document.getElementById('loanDetails').style.display = 'none';
        return;
    }
    
    // Calculate interest rate (base rate + risk premium)
    const riskPremium = currentUser.creditScore ? (800 - currentUser.creditScore) / 100 : 2;
    const interestRate = category.baseRate + riskPremium;
    
    // Calculate EMI
    const monthlyRate = interestRate / 100 / 12;
    const emi = (amount * monthlyRate * Math.pow(1 + monthlyRate, tenure)) / (Math.pow(1 + monthlyRate, tenure) - 1);
    const totalAmount = emi * tenure;
    
    // Determine risk grade
    const riskGrade = currentUser.creditScore >= 750 ? 'A' : 
                     currentUser.creditScore >= 700 ? 'A-' :
                     currentUser.creditScore >= 650 ? 'B+' :
                     currentUser.creditScore >= 600 ? 'B' : 'C';
    
    // Update display
    document.getElementById('calculatedRate').textContent = interestRate.toFixed(1) + '%';
    document.getElementById('calculatedEMI').textContent = '₹' + Math.round(emi).toLocaleString();
    document.getElementById('calculatedTotal').textContent = '₹' + Math.round(totalAmount).toLocaleString();
    document.getElementById('calculatedRisk').textContent = riskGrade;
    
    document.getElementById('loanDetails').style.display = 'block';
}

function handleLoanApplication(e) {
    e.preventDefault();
    
    const formData = {
        categoryId: parseInt(document.getElementById('loanCategory').value),
        amount: parseInt(document.getElementById('loanAmount').value),
        tenure: parseInt(document.getElementById('loanTenure').value),
        purpose: document.getElementById('loanPurpose').value
    };
    
    const category = appData.loanCategories.find(c => c.id === formData.categoryId);
    const riskPremium = currentUser.creditScore ? (800 - currentUser.creditScore) / 100 : 2;
    const interestRate = category.baseRate + riskPremium;
    const monthlyRate = interestRate / 100 / 12;
    const emi = (formData.amount * monthlyRate * Math.pow(1 + monthlyRate, formData.tenure)) / (Math.pow(1 + monthlyRate, formData.tenure) - 1);
    const riskGrade = currentUser.creditScore >= 750 ? 'A' : 
                     currentUser.creditScore >= 700 ? 'A-' :
                     currentUser.creditScore >= 650 ? 'B+' :
                     currentUser.creditScore >= 600 ? 'B' : 'C';
    
    const newLoan = {
        id: appData.loanApplications.length + 1,
        borrowerId: currentUser.id,
        borrowerName: currentUser.name,
        amount: formData.amount,
        categoryId: formData.categoryId,
        category: category.name,
        purpose: formData.purpose,
        tenure: formData.tenure,
        interestRate: parseFloat(interestRate.toFixed(1)),
        status: 'approved',
        fundedAmount: 0,
        requiredAmount: formData.amount,
        appliedDate: new Date().toISOString().split('T')[0],
        approvedDate: new Date().toISOString().split('T')[0],
        riskGrade: riskGrade,
        monthlyEMI: Math.round(emi),
        lenders: []
    };
    
    appData.loanApplications.push(newLoan);
    
    closeModal('loanApplicationModal');
    showToast('Loan application submitted successfully!', 'success');
    
    // Refresh borrower dashboard
    if (currentUser.role === 'borrower') {
        loadBorrowerDashboard();
    }
    
    // Clear form
    document.getElementById('loanApplicationForm').reset();
    document.getElementById('loanDetails').style.display = 'none';
}

// Investment Functions
function showInvestmentModal(loanId) {
    const loan = appData.loanApplications.find(l => l.id === loanId);
    if (!loan) return;
    
    selectedLoanForInvestment = loan;
    
    const remainingAmount = loan.requiredAmount - loan.fundedAmount;
    const detailsDiv = document.getElementById('investmentDetails');
    
    detailsDiv.innerHTML = `
        <h4>${loan.borrowerName} - ${loan.category}</h4>
        <div class="details-grid">
            <div class="detail-item">
                <span>Total Required</span>
                <span>₹${loan.requiredAmount.toLocaleString()}</span>
            </div>
            <div class="detail-item">
                <span>Already Funded</span>
                <span>₹${loan.fundedAmount.toLocaleString()}</span>
            </div>
            <div class="detail-item">
                <span>Remaining</span>
                <span>₹${remainingAmount.toLocaleString()}</span>
            </div>
            <div class="detail-item">
                <span>Interest Rate</span>
                <span>${loan.interestRate}%</span>
            </div>
            <div class="detail-item">
                <span>Tenure</span>
                <span>${loan.tenure} months</span>
            </div>
            <div class="detail-item">
                <span>Risk Grade</span>
                <span class="risk-grade risk-grade--${loan.riskGrade.toLowerCase().replace('+', '')}">${loan.riskGrade}</span>
            </div>
        </div>
        <div style="margin: 16px 0; padding: 16px; background: #f9f9f9; border-radius: 8px;">
            <strong>Purpose:</strong> ${loan.purpose}
        </div>
    `;
    
    // Set max investment amount
    document.getElementById('investmentAmount').max = remainingAmount;
    
    document.getElementById('investmentModal').classList.remove('hidden');
    
    // Update expected return on input change
    document.getElementById('investmentAmount').oninput = function() {
        const amount = parseInt(this.value) || 0;
        const monthlyReturn = (amount * loan.interestRate / 100 / 12);
        document.getElementById('expectedReturn').textContent = '₹' + Math.round(monthlyReturn).toLocaleString();
    };
}

function handleInvestment(e) {
    e.preventDefault();
    
    const amount = parseInt(document.getElementById('investmentAmount').value);
    const loan = selectedLoanForInvestment;
    
    if (!amount || amount <= 0) {
        showToast('Please enter a valid investment amount', 'error');
        return;
    }
    
    const remainingAmount = loan.requiredAmount - loan.fundedAmount;
    if (amount > remainingAmount) {
        showToast('Investment amount cannot exceed remaining amount', 'error');
        return;
    }
    
    // Add lender to loan
    loan.lenders.push({
        lenderId: currentUser.id,
        lenderName: currentUser.name,
        amount: amount,
        date: new Date().toISOString().split('T')[0]
    });
    
    // Update loan funded amount
    loan.fundedAmount += amount;
    
    // Update loan status
    if (loan.fundedAmount >= loan.requiredAmount) {
        loan.status = 'funded';
        loan.fundedDate = new Date().toISOString().split('T')[0];
    } else {
        loan.status = 'partially_funded';
    }
    
    // Add transaction
    const newTransaction = {
        id: appData.transactions.length + 1,
        userId: currentUser.id,
        type: 'investment',
        amount: amount,
        loanId: loan.id,
        borrowerName: loan.borrowerName,
        date: new Date().toISOString().split('T')[0],
        status: 'completed',
        interestRate: loan.interestRate,
        tenure: loan.tenure
    };
    
    appData.transactions.push(newTransaction);
    
    closeModal('investmentModal');
    showToast('Investment successful!', 'success');
    
    // Refresh lender dashboard
    if (currentUser.role === 'lender') {
        loadLenderDashboard();
    }
    
    // Clear form
    document.getElementById('investmentForm').reset();
    selectedLoanForInvestment = null;
}

// EMI Calculator Functions
function showEMICalculator() {
    document.getElementById('emiCalculatorModal').classList.remove('hidden');
}

function calculateEMI() {
    const amount = parseFloat(document.getElementById('emiAmount').value);
    const rate = parseFloat(document.getElementById('emiRate').value);
    const tenure = parseInt(document.getElementById('emiTenure').value);
    
    if (!amount || !rate || !tenure) return;
    
    const monthlyRate = rate / 100 / 12;
    const emi = (amount * monthlyRate * Math.pow(1 + monthlyRate, tenure)) / (Math.pow(1 + monthlyRate, tenure) - 1);
    const totalAmount = emi * tenure;
    const totalInterest = totalAmount - amount;
    
    document.getElementById('emiMonthly').textContent = '₹' + Math.round(emi).toLocaleString();
    document.getElementById('emiInterest').textContent = '₹' + Math.round(totalInterest).toLocaleString();
    document.getElementById('emiTotal').textContent = '₹' + Math.round(totalAmount).toLocaleString();
}

// Utility Functions
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    const toastIcon = document.getElementById('toastIcon');
    
    // Set message
    toastMessage.textContent = message;
    
    // Set icon and class based on type
    toast.className = `toast ${type}`;
    
    switch(type) {
        case 'success':
            toastIcon.innerHTML = '<i class="fas fa-check-circle"></i>';
            break;
        case 'error':
            toastIcon.innerHTML = '<i class="fas fa-exclamation-circle"></i>';
            break;
        case 'warning':
            toastIcon.innerHTML = '<i class="fas fa-exclamation-triangle"></i>';
            break;
        default:
            toastIcon.innerHTML = '<i class="fas fa-info-circle"></i>';
    }
    
    // Show toast
    toast.classList.remove('hidden');
    
    // Hide after 3 seconds
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 3000);
}

function getKYCStatusClass(status) {
    switch(status) {
        case 'completed': return 'status--success';
        case 'in_progress': return 'status--warning';
        case 'pending': return 'status--info';
        default: return 'status--info';
    }
}

function getKYCStatusText(status) {
    switch(status) {
        case 'completed': return 'KYC Verified';
        case 'in_progress': return 'KYC In Progress';
        case 'pending': return 'KYC Pending';
        default: return 'KYC Pending';
    }
}

function getLoanStatusClass(status) {
    switch(status) {
        case 'funded': return 'status--success';
        case 'approved': return 'status--info';
        case 'partially_funded': return 'status--warning';
        case 'pending': return 'status--info';
        case 'rejected': return 'status--error';
        default: return 'status--info';
    }
}

function getLoanStatusText(status) {
    switch(status) {
        case 'funded': return 'Funded';
        case 'approved': return 'Approved';
        case 'partially_funded': return 'Partially Funded';
        case 'pending': return 'Under Review';
        case 'rejected': return 'Rejected';
        default: return status;
    }
}

// Demo Helper Functions (for testing)
function populateDemoCredentials() {
    // Admin login
    if (confirm('Fill admin credentials?')) {
        document.getElementById('loginUsername').value = 'admin';
        document.getElementById('loginPassword').value = 'admin123';
        document.getElementById('loginRole').value = 'admin';
    }
}

// Add demo button functionality (hidden feature)
document.addEventListener('keydown', function(e) {
    if (e.ctrlKey && e.shiftKey && e.key === 'D') {
        populateDemoCredentials();
    }
});