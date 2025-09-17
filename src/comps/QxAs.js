
export const step1 = [
    {
        question: 'What do you need funding for?',
        opts: [
            'Working capital',
            'Equipment',
            'Inventory',
            'Marketing',
            'Hiring/Payroll',
            'Renovation/Expansion',
            'Refinance/Consolidate',
            'Commercial Real Estate',
            // 'Vehicle',
            'Startup costs'
        ]
    },
    {
        question: 'How much are you looking for?',
        opts: [
            '$5k',
            '$10k',
            '$25k',
            '$50k',
            '$100k',
            '$250k',
            '$500k+'
        ]
    },
    {
        question: 'How soon?',
        opts: [
            '7 days',
            '2 - 4 weeks',
            '1 - 3 months'
        ]
    },
    {
        question: 'How long have you been in business?',
        opts: [
            'Not operating yet',
            'Less than 6 months',
            '6 - 12 months',
            '1 - 2 years',
            '2 - 5 years',
            '5+ years'
        ]
    },
    {
        question: 'What’s your typical monthly revenue? (Average before expenses)',
        opts: [
            'Less than $10k',
            '$10k - $25k',
            '$25k - $50k',
            '$50k - $100k',
            'Over $100k'
        ]
    },
    {
        question: 'What’s your business type?',
        opts: [
            'Sole prop',
            'LLC',
            'Corp',
            'Partnership',
            'Nonprofit',
            'Other'
        ]
    },
    {
        question: 'What’s the owner’s credit range?',
        opts: [
            'less than 600',
            '600 - 639',
            '640 - 679',
            '680 - 720',
            '720+'
        ]
    },
    {
        question: 'Desired payment frequency',
        opts: [
            'Monthly',
            'Quarterly'
        ]
    },
    {
        question: 'Preferred repayment term:',
        opts: [
            'Monthly',
            'Quarterly',
            'Yearly'
        ]
    },
    {
        question: 'Any recent bankruptcies, tax liens, or defaults?',
        opts: [
            'Yes',
            'No'
        ]
    },
    {
        question: 'Is this business currently operating?',
        opts: [
            'Yes',
            'No'
        ]
    },
    {
        question: 'Do you have collateral to pledge',
        opts: [
            'Yes',
            'No'
        ]
    },
    
];

export const step2 = [
    'Legal business name',
    'DBA / trade name',
    'EIN / Tax ID (Enter SSN if you’re a sole proprietor.)',
    // 'Business start date',
    'Where’s your business located?',
    'Business address',
	'Business phone',
	'Business email',
    'Website (optional)',
    'Industry / NAICS code',
	'Date established',
	'Annual revenue (last full year)',
	'Average monthly revenue (current year)',
	'Number of employees (FT / PT)',
    'Business bank name',
	'Average monthly deposits',
	// 'Number of deposits per month',
	'Current business checking balance (optional)'
];

export const step3 = [
    {
        question: 'Business liabilities',
        opts: [
            'Accounts payable',
            'Credit lines',
            'Other debt'
        ]
    },
    {
        question: 'Business assets',
        opts: [
            'Real Estate',
            'Equipments',
            'Accounts receivable',
            'Inventory',
            'Other'
        ]
    },
];

export const step4 = [
    {
        fullName: '',
        Title: '',
        Ownership: '',
        SSN: '',
        DOB: '',
        HomeAddress: '',
        CitizenshipStatus: '',
        Email: '',
        phone: ''
    }
];
