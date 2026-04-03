// Mock Database for Pharmacy Management System

export const mockMedicines = [
    { id: 'M001', name: 'Amoxicillin 500mg', category: 'Antibiotic', batchNo: 'B-2023-45', expiryDate: '2026-10-15', stockQty: 250, unitPrice: 12.50, supplierId: 'S001' },
    { id: 'M002', name: 'Paracetamol 650mg', category: 'Analgesic', batchNo: 'B-2024-12', expiryDate: '2027-01-20', stockQty: 1500, unitPrice: 2.00, supplierId: 'S002' },
    { id: 'M003', name: 'Ibuprofen 400mg', category: 'NSAID', batchNo: 'B-2023-88', expiryDate: '2025-11-30', stockQty: 420, unitPrice: 5.50, supplierId: 'S002' },
    { id: 'M004', name: 'Cetirizine 10mg', category: 'Antihistamine', batchNo: 'C-2024-05', expiryDate: '2026-06-10', stockQty: 800, unitPrice: 3.20, supplierId: 'S003' },
    { id: 'M005', name: 'Omeprazole 20mg', category: 'Antacid', batchNo: 'O-2023-11', expiryDate: '2026-03-22', stockQty: 15, unitPrice: 8.00, supplierId: 'S001' },
    { id: 'M006', name: 'Azithromycin 250mg', category: 'Antibiotic', batchNo: 'A-2023-90', expiryDate: '2026-08-14', stockQty: 180, unitPrice: 22.00, supplierId: 'S004' },
    { id: 'M007', name: 'Metformin 500mg', category: 'Antidiabetic', batchNo: 'M-2024-02', expiryDate: '2027-05-01', stockQty: 300, unitPrice: 4.50, supplierId: 'S005' },
    { id: 'M008', name: 'Amlodipine 5mg', category: 'Antihypertensive', batchNo: 'A-2024-11', expiryDate: '2028-02-15', stockQty: 600, unitPrice: 6.00, supplierId: 'S005' },
    { id: 'M009', name: 'Atorvastatin 20mg', category: 'Statin', batchNo: 'A-2023-33', expiryDate: '2026-07-20', stockQty: 450, unitPrice: 15.00, supplierId: 'S001' },
    { id: 'M010', name: 'Losartan 50mg', category: 'Antihypertensive', batchNo: 'L-2023-77', expiryDate: '2026-04-10', stockQty: 8, unitPrice: 9.50, supplierId: 'S002' },
    { id: 'M011', name: 'Salbutamol Inhaler', category: 'Bronchodilator', batchNo: 'S-2024-04', expiryDate: '2027-09-12', stockQty: 85, unitPrice: 150.00, supplierId: 'S003' },
    { id: 'M012', name: 'Levothyroxine 50mcg', category: 'Thyroid', batchNo: 'L-2023-01', expiryDate: '2025-10-31', stockQty: 220, unitPrice: 7.00, supplierId: 'S004' },
    { id: 'M013', name: 'Pantoprazole 40mg', category: 'Antacid', batchNo: 'P-2024-15', expiryDate: '2027-11-20', stockQty: 340, unitPrice: 11.00, supplierId: 'S001' },
    { id: 'M014', name: 'Montelukast 10mg', category: 'Antiasthmatic', batchNo: 'M-2023-50', expiryDate: '2026-01-15', stockQty: 110, unitPrice: 18.00, supplierId: 'S002' },
    { id: 'M015', name: 'Clopidogrel 75mg', category: 'Antiplatelet', batchNo: 'C-2023-82', expiryDate: '2026-12-05', stockQty: 275, unitPrice: 20.00, supplierId: 'S005' },
    { id: 'M016', name: 'Ciprofloxacin 500mg', category: 'Antibiotic', batchNo: 'C-2024-19', expiryDate: '2027-04-22', stockQty: 0, unitPrice: 14.00, supplierId: 'S003' },
    { id: 'M017', name: 'Fluoxetine 20mg', category: 'Antidepressant', batchNo: 'F-2023-09', expiryDate: '2026-02-28', stockQty: 140, unitPrice: 10.00, supplierId: 'S004' },
    { id: 'M018', name: 'Diazepam 5mg', category: 'Sedative', batchNo: 'D-2023-41', expiryDate: '2025-08-10', stockQty: 60, unitPrice: 8.50, supplierId: 'S001' },
    { id: 'M019', name: 'Vitamin C 1000mg', category: 'Supplement', batchNo: 'V-2024-08', expiryDate: '2028-06-30', stockQty: 800, unitPrice: 5.00, supplierId: 'S002' },
    { id: 'M020', name: 'Zinc Sulfate 50mg', category: 'Supplement', batchNo: 'Z-2024-10', expiryDate: '2028-08-15', stockQty: 500, unitPrice: 4.00, supplierId: 'S003' }
];

export const mockSuppliers = [
    { id: 'S001', name: 'PharmaCorp Global', contact: '+1 (555) 123-4567', email: 'orders@pharmacorp.com', address: '123 Health Ave, NY', lastOrderDate: '2026-02-15' },
    { id: 'S002', name: 'MedLife Distributors', contact: '+1 (555) 987-6543', email: 'supply@medlife.net', address: '45 Wellness Blvd, CA', lastOrderDate: '2026-03-01' },
    { id: 'S003', name: 'CureAll Pharmaceuticals', contact: '+1 (555) 456-7890', email: 'sales@cureall.co', address: '78 Bio Park, TX', lastOrderDate: '2026-02-28' },
    { id: 'S004', name: 'Apex Health Supply', contact: '+1 (555) 234-5678', email: 'contact@apexhealth.com', address: '90 Genesis St, IL', lastOrderDate: '2026-01-20' },
    { id: 'S005', name: 'Pioneer Meds', contact: '+1 (555) 876-5432', email: 'info@pioneermeds.org', address: '34 Care Lane, FL', lastOrderDate: '2026-03-10' }
];

export const mockPatients = [
    { id: 'P001', name: 'James Wilson', age: 45, contact: '+1 (555) 111-2222', totalPurchases: 450.00, lastVisit: '2026-03-12' },
    { id: 'P002', name: 'Sarah Connor', age: 32, contact: '+1 (555) 333-4444', totalPurchases: 120.50, lastVisit: '2026-03-15' },
    { id: 'P003', name: 'Robert Chen', age: 58, contact: '+1 (555) 555-6666', totalPurchases: 890.00, lastVisit: '2026-03-01' },
    { id: 'P004', name: 'Emily Davis', age: 24, contact: '+1 (555) 777-8888', totalPurchases: 45.00, lastVisit: '2026-02-20' },
    { id: 'P005', name: 'Michael Brown', age: 67, contact: '+1 (555) 999-0000', totalPurchases: 1240.75, lastVisit: '2026-03-16' },
    { id: 'P006', name: 'Linda Martinez', age: 41, contact: '+1 (555) 222-3333', totalPurchases: 320.00, lastVisit: '2026-03-05' },
    { id: 'P007', name: 'David Smith', age: 50, contact: '+1 (555) 444-5555', totalPurchases: 560.25, lastVisit: '2026-02-28' },
    { id: 'P008', name: 'Susan Johnson', age: 29, contact: '+1 (555) 666-7777', totalPurchases: 95.00, lastVisit: '2026-03-10' },
    { id: 'P009', name: 'William Taylor', age: 72, contact: '+1 (555) 888-9999', totalPurchases: 2100.50, lastVisit: '2026-03-14' },
    { id: 'P010', name: 'Jessica Anderson', age: 35, contact: '+1 (555) 000-1111', totalPurchases: 175.00, lastVisit: '2026-03-08' }
];

// Helper to generate some realistic-looking past 30 days sales data
const generateSalesHistory = () => {
    const history = [];
    const today = new Date('2026-03-17T12:00:00Z');

    for (let i = 0; i < 30; i++) {
        const d = new Date(today);
        d.setDate(d.getDate() - i);
        const dateStr = d.toISOString().split('T')[0];

        // Random number of transactions per day (3 to 12)
        const numTransactions = Math.floor(Math.random() * 10) + 3;
        let dailyTotal = 0;

        for (let j = 0; j < numTransactions; j++) {
            // Pick random medicines
            const itemsCount = Math.floor(Math.random() * 3) + 1;
            const items = [];
            let invoiceTotal = 0;

            for (let k = 0; k < itemsCount; k++) {
                const medIndex = Math.floor(Math.random() * mockMedicines.length);
                const med = mockMedicines[medIndex];
                const qty = Math.floor(Math.random() * 3) + 1;
                const total = qty * med.unitPrice;
                items.push({ medicineId: med.id, name: med.name, qty, unitPrice: med.unitPrice, total });
                invoiceTotal += total;
            }

            const tax = invoiceTotal * 0.18;
            const grandTotal = invoiceTotal + tax;
            dailyTotal += grandTotal;

            history.push({
                invoiceId: `INV-${dateStr.replace(/-/g, '')}-${j + 100}`,
                date: dateStr,
                items,
                subTotal: invoiceTotal,
                tax,
                discount: 0,
                grandTotal
            });
        }
    }
    return history;
};

export const mockSalesHistory = generateSalesHistory();
