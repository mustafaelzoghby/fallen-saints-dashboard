export const INITIAL_ORDERS = [
  { id: 'FS-10482', customer: 'Tara Menon', city: 'Mumbai', amount: 4290, status: 'Pending', hour: 10, minute: 42, items: ['Bad Influence Tee (L)', 'Halo Cap'], method: 'UPI', courier: 'Not assigned', tracking: '', date: 'Nov 2, 10:42 AM', express: true },
  { id: 'FS-10481', customer: 'Aarav Mehta', city: 'Bengaluru', amount: 6150, status: 'In transit', hour: 9, minute: 18, items: ['Cloud 9 Heavyweight Tee (M)', 'Void Cargo Pants'], method: 'Credit / debit card', courier: 'Blue Dart', tracking: 'BD-88412093', date: 'Nov 2, 09:18 AM', express: true },
  { id: 'FS-10480', customer: 'Ishita Nair', city: 'Kochi', amount: 2499, status: 'Pending', hour: 8, minute: 50, items: ['Void of Nothing Tee (S)'], method: 'COD', courier: 'Not assigned', tracking: '', date: 'Nov 2, 08:50 AM', express: false },
  { id: 'FS-10479', customer: 'Bombay Closet Co', city: 'Mumbai', amount: 12712, status: 'In transit', hour: 7, minute: 12, items: ['Drop 02 Wholesale Bundle x4'], method: 'Net banking', courier: 'Delhivery', tracking: 'DL-49102834', date: 'Nov 2, 07:12 AM', express: false },
  { id: 'FS-10478', customer: 'Vikram Joshi', city: 'Delhi', amount: 3180, status: 'Delivered', hour: 6, minute: 25, items: ['Oversized Acid Hoodie (L)'], method: 'Credit / debit card', courier: 'Blue Dart', tracking: 'BD-77391042', date: 'Nov 2, 06:25 AM', express: false },
  { id: 'FS-10477', customer: 'Diya Sharma', city: 'New Delhi', amount: 2628, status: 'Pending', hour: 11, minute: 15, items: ['Saints Mesh Beanie', 'Graphic Socks Pack'], method: 'UPI', courier: 'Not assigned', tracking: '', date: 'Nov 2, 11:15 AM', express: false },
  { id: 'FS-10476', customer: 'Kabir Malhotra', city: 'Pune', amount: 5420, status: 'Delivered', hour: 5, minute: 40, items: ['Distressed Varsity Jacket (M)'], method: 'UPI', courier: 'DTDC', tracking: 'DT-62019482', date: 'Nov 1, 05:40 PM', express: false },
  { id: 'FS-10475', customer: 'Nisha Kapoor', city: 'Hyderabad', amount: 1899, status: 'In transit', hour: 4, minute: 10, items: ['Halo Cap (Washed Charcoal)'], method: 'UPI', courier: 'Blue Dart', tracking: 'BD-66120938', date: 'Nov 1, 04:10 PM', express: false },
  { id: 'FS-10474', customer: 'Rohan Verma', city: 'Jaipur', amount: 3890, status: 'Delivered', hour: 3, minute: 35, items: ['Cloud 9 Heavyweight Tee (XL)', 'Halo Cap'], method: 'Credit / debit card', courier: 'Delhivery', tracking: 'DL-39012845', date: 'Nov 1, 03:35 PM', express: false },
  { id: 'FS-10473', customer: 'Sana Khan', city: 'Mumbai', amount: 4750, status: 'Delivered', hour: 2, minute: 20, items: ['Bad Influence Tee (M)', 'Canvas Tote'], method: 'UPI', courier: 'Blue Dart', tracking: 'BD-55102938', date: 'Nov 1, 02:20 PM', express: false },
  { id: 'FS-10472', customer: 'Devansh Rao', city: 'Chennai', amount: 2999, status: 'In transit', hour: 1, minute: 48, items: ['Nightshift Knit Polo (L)'], method: 'Credit / debit card', courier: 'Aramex', tracking: 'AX-90128475', date: 'Nov 1, 01:48 PM', express: true },
  { id: 'FS-10471', customer: 'Ananya Sen', city: 'Kolkata', amount: 6490, status: 'Delivered', hour: 0, minute: 32, items: ['Drop 02 Boxy Zip Hoodie (M)', 'Tee'], method: 'Net banking', courier: 'Delhivery', tracking: 'DL-28471920', date: 'Nov 1, 12:32 PM', express: false },
  { id: 'FS-10470', customer: 'Zaid Siddiqui', city: 'Ahmedabad', amount: 2150, status: 'Delivered', hour: 11, minute: 4, items: ['Void of Nothing Tee (L)'], method: 'UPI', courier: 'DTDC', tracking: 'DT-51920384', date: 'Oct 31, 11:04 AM', express: false },
  { id: 'FS-10469', customer: 'Meera Krishnan', city: 'Bengaluru', amount: 5200, status: 'In transit', hour: 9, minute: 52, items: ['Raw Hem Denim Overshirt (S)'], method: 'Credit / debit card', courier: 'Blue Dart', tracking: 'BD-44019283', date: 'Oct 31, 09:52 AM', express: false },
  { id: 'FS-10468', customer: 'Pranav Kulkarni', city: 'Pune', amount: 3450, status: 'Delivered', hour: 8, minute: 15, items: ['Bad Influence Tee (XL)'], method: 'UPI', courier: 'Delhivery', tracking: 'DL-19283746', date: 'Oct 31, 08:15 AM', express: false },
  { id: 'FS-10467', customer: 'Rhea Dsouza', city: 'Goa', amount: 4120, status: 'Delivered', hour: 6, minute: 48, items: ['Sunfade Resort Shirt (M)'], method: 'Credit / debit card', courier: 'Blue Dart', tracking: 'BD-33918274', date: 'Oct 30, 06:48 PM', express: false },
  { id: 'FS-10466', customer: 'Omar Farooq', city: 'Cairo', amount: 7850, status: 'Delivered', hour: 5, minute: 12, items: ['Oversized Acid Hoodie (L)', 'Halo Cap'], method: 'Credit / debit card', courier: 'Aramex', tracking: 'AX-71920412', date: 'Oct 30, 05:12 PM', express: true },
  { id: 'FS-10465', customer: 'Kriti Bansal', city: 'Delhi', amount: 1790, status: 'Delivered', hour: 4, minute: 2, items: ['Graphic Socks 3-Pack'], method: 'UPI', courier: 'DTDC', tracking: 'DT-88392014', date: 'Oct 30, 04:02 PM', express: false },
  { id: 'FS-10464', customer: 'Arjun Patel', city: 'Surat', amount: 4999, status: 'Delivered', hour: 2, minute: 44, items: ['Void Cargo Pants (32)'], method: 'UPI', courier: 'Delhivery', tracking: 'DL-77482910', date: 'Oct 29, 02:44 PM', express: false },
  { id: 'FS-10463', customer: 'Maya Iyer', city: 'Chennai', amount: 3290, status: 'Delivered', hour: 1, minute: 16, items: ['Cloud 9 Heavyweight Tee (M)'], method: 'Net banking', courier: 'Blue Dart', tracking: 'BD-22918374', date: 'Oct 29, 01:16 PM', express: false },
  { id: 'FS-10462', customer: 'Siddharth Roy', city: 'Kolkata', amount: 5600, status: 'Delivered', hour: 10, minute: 8, items: ['Distressed Varsity Jacket (L)'], method: 'Credit / debit card', courier: 'Blue Dart', tracking: 'BD-11928374', date: 'Oct 28, 10:08 AM', express: false },
];

export const INITIAL_PAYMENTS = [
  { id: 'TXN-88415', orderId: 'FS-10482', customer: 'Tara Menon', method: 'UPI', amount: 1558, date: 'Nov 2, 04:18 PM', status: 'Refunded', note: 'Size exchange return processed' },
  { id: 'TXN-88414', orderId: 'FS-10481', customer: 'Aarav Mehta', method: 'UPI', amount: 5047, date: 'Nov 1, 09:50 PM', status: 'Success', note: 'Instant UPI capture' },
  { id: 'TXN-88413', orderId: 'FS-10480', customer: 'Ishita Nair', method: 'Credit / debit card', amount: 1456, date: 'Nov 1, 06:22 PM', status: 'Success', note: 'Visa ending 4821' },
  { id: 'TXN-88412', orderId: 'FS-10479', customer: 'Vikram Joshi', method: 'Credit / debit card', amount: 3188, date: 'Oct 31, 03:11 PM', status: 'Failed', note: '3DS OTP timeout' },
  { id: 'TXN-88411', orderId: 'FS-10478', customer: 'Bombay Closet Co', method: 'Net banking', amount: 12712, date: 'Oct 31, 10:55 AM', status: 'Success', note: 'HDFC Corporate NetBanking' },
  { id: 'TXN-88410', orderId: 'FS-10477', customer: 'Diya Sharma', method: 'Credit / debit card', amount: 2628, date: 'Oct 31, 09:12 AM', status: 'Success', note: 'Mastercard ending 9034' },
  { id: 'TXN-88409', orderId: 'FS-10476', customer: 'Kabir Malhotra', method: 'UPI', amount: 5420, date: 'Oct 30, 08:40 PM', status: 'Success', note: 'GPay UPI collect' },
  { id: 'TXN-88408', orderId: 'FS-10475', customer: 'Nisha Kapoor', method: 'COD', amount: 2799, date: 'Oct 30, 05:19 PM', status: 'Pending', note: 'Awaiting courier remittance' },
  { id: 'TXN-88407', orderId: 'FS-10474', customer: 'Rohan Verma', method: 'Credit / debit card', amount: 3890, date: 'Oct 30, 02:05 PM', status: 'Success', note: 'Amex ending 1102' },
  { id: 'TXN-88406', orderId: 'FS-10473', customer: 'Sana Khan', method: 'UPI', amount: 4750, date: 'Oct 29, 07:34 PM', status: 'Success', note: 'PhonePe UPI' },
  { id: 'TXN-88405', orderId: 'FS-10472', customer: 'Devansh Rao', method: 'Credit / debit card', amount: 3488, date: 'Oct 29, 04:12 PM', status: 'Refunded', note: 'Cancelled before dispatch' },
  { id: 'TXN-88404', orderId: 'FS-10471', customer: 'Ananya Sen', method: 'Net banking', amount: 6490, date: 'Oct 29, 11:28 AM', status: 'Success', note: 'ICICI Retail' },
  { id: 'TXN-88403', orderId: 'FS-10470', customer: 'Zaid Siddiqui', method: 'UPI', amount: 2945, date: 'Oct 28, 09:05 PM', status: 'Failed', note: 'Insufficient balance' },
  { id: 'TXN-88402', orderId: 'FS-10469', customer: 'Meera Krishnan', method: 'Credit / debit card', amount: 5200, date: 'Oct 28, 03:49 PM', status: 'Success', note: 'Visa ending 3319' },
  { id: 'TXN-88401', orderId: 'FS-10468', customer: 'Pranav Kulkarni', method: 'UPI', amount: 3290, date: 'Oct 28, 10:22 AM', status: 'Failed', note: 'Bank server declined' },
  { id: 'TXN-88400', orderId: 'FS-10467', customer: 'Rhea Dsouza', method: 'Credit / debit card', amount: 4120, date: 'Oct 27, 06:15 PM', status: 'Success', note: 'Mastercard ending 7710' },
];

export const INITIAL_SHIPMENTS = [
  { id: 'SHP-301', orderId: 'FS-10481', customer: 'Ishita Nair', city: 'Kochi', express: false, courier: 'Not assigned', tracking: '', shipped: '—', expected: '—', status: 'Not shipped', tab: 'To ship' },
  { id: 'SHP-302', orderId: 'FS-10479', customer: 'Bombay Closet Co', city: 'Mumbai', express: false, courier: 'Not assigned', tracking: '', shipped: '—', expected: '—', status: 'Not shipped', tab: 'To ship' },
  { id: 'SHP-303', orderId: 'FS-10477', customer: 'Diya Sharma', city: 'New Delhi', express: true, courier: 'Blue Dart', tracking: 'BD-88412093', shipped: '—', expected: 'Nov 4', status: 'Awaiting pickup', tab: 'To ship' },
  { id: 'SHP-304', orderId: 'FS-10482', customer: 'Tara Menon', city: 'Mumbai', express: true, courier: 'Blue Dart', tracking: 'BD-91028374', shipped: 'Nov 1', expected: 'Nov 3', status: 'Out for delivery', tab: 'In transit' },
  { id: 'SHP-305', orderId: 'FS-10475', customer: 'Nisha Kapoor', city: 'Hyderabad', express: false, courier: 'Delhivery', tracking: 'DL-49102834', shipped: 'Oct 31', expected: 'Nov 4', status: 'In hub transit', tab: 'In transit' },
  { id: 'SHP-306', orderId: 'FS-10472', customer: 'Devansh Rao', city: 'Chennai', express: true, courier: 'Aramex', tracking: 'AX-90128475', shipped: 'Nov 1', expected: 'Nov 3', status: 'In transit', tab: 'In transit' },
  { id: 'SHP-307', orderId: 'FS-10478', customer: 'Vikram Joshi', city: 'Delhi', express: false, courier: 'Blue Dart', tracking: 'BD-77391042', shipped: 'Oct 28', expected: 'Oct 31', status: 'Delivered', tab: 'Delivered' },
  { id: 'SHP-308', orderId: 'FS-10476', customer: 'Kabir Malhotra', city: 'Pune', express: false, courier: 'DTDC', tracking: 'DT-62019482', shipped: 'Oct 28', expected: 'Oct 30', status: 'Delivered', tab: 'Delivered' },
  { id: 'SHP-309', orderId: 'FS-10474', customer: 'Rohan Verma', city: 'Jaipur', express: false, courier: 'Delhivery', tracking: 'DL-39012845', shipped: 'Oct 27', expected: 'Oct 30', status: 'Delivered', tab: 'Delivered' },
  { id: 'SHP-310', orderId: 'FS-10473', customer: 'Sana Khan', city: 'Mumbai', express: true, courier: 'Blue Dart', tracking: 'BD-55102938', shipped: 'Oct 27', expected: 'Oct 29', status: 'Delivered', tab: 'Delivered' },
  { id: 'SHP-311', orderId: 'FS-10466', customer: 'Omar Farooq', city: 'Cairo', express: true, courier: 'Aramex', tracking: 'AX-71920412', shipped: 'Oct 26', expected: 'Oct 29', status: 'Delivered', tab: 'Delivered' },
  { id: 'SHP-312', orderId: 'FS-10460', customer: 'Neha Bhatia', city: 'Chandigarh', express: false, courier: 'Delhivery', tracking: 'DL-11293847', shipped: 'Oct 24', expected: 'Oct 27', status: 'Return requested (Size L → M)', tab: 'Returns' },
];

export const INITIAL_COUPONS = [
  { id: 'CPN-1', code: 'WELCOME15', headline: '15% OFF', type: 'percent', value: 15, status: 'Active', minOrder: 1499, scope: 'All products', uses: 142, maxUses: 500, expires: 'Dec 31, 2026', torn: false },
  { id: 'CPN-2', code: 'SAVE200', headline: '₹200 OFF', type: 'fixed', value: 200, status: 'Active', minOrder: 1999, scope: 'Drop 02 Tees', uses: 89, maxUses: 300, expires: 'Nov 30, 2026', torn: false },
  { id: 'CPN-3', code: 'FREESHIP', headline: 'FREE SHIPPING', type: 'shipping', value: 0, status: 'Active', minOrder: 999, scope: 'Express & Standard', uses: 318, maxUses: 1000, expires: 'No expiry', torn: false },
  { id: 'CPN-4', code: 'VIP25', headline: '25% OFF', type: 'percent', value: 25, status: 'Active', minOrder: 4500, scope: 'Category: Outerwear', uses: 27, maxUses: 100, expires: 'Nov 15, 2026', torn: false },
  { id: 'CPN-5', code: 'FIRSTDROP', headline: '10% OFF', type: 'percent', value: 10, status: 'Active', minOrder: 0, scope: 'First order only', uses: 214, maxUses: 500, expires: 'Dec 15, 2026', torn: false },
  { id: 'CPN-6', code: 'SAINT500', headline: '₹500 OFF', type: 'fixed', value: 500, status: 'Active', minOrder: 3999, scope: 'Hoodies & Jackets', uses: 64, maxUses: 200, expires: 'Nov 25, 2026', torn: false },
  { id: 'CPN-7', code: 'WINTER20', headline: '20% OFF', type: 'percent', value: 20, status: 'Scheduled', minOrder: 2500, scope: 'Starts Nov 12 · Weekend', uses: 0, maxUses: 400, expires: 'Nov 18, 2026', torn: false },
  { id: 'CPN-8', code: 'FLASH30', headline: '30% OFF', type: 'percent', value: 30, status: 'Expired', minOrder: 2000, scope: 'Oct Flash Drop', uses: 190, maxUses: 190, expires: 'Oct 20, 2026', torn: true },
  { id: 'CPN-9', code: 'HEADWEAR15', headline: '15% OFF', type: 'percent', value: 15, status: 'Active', minOrder: 1199, scope: 'Halo Caps & Beanies', uses: 51, maxUses: 250, expires: 'Dec 01, 2026', torn: false },
  { id: 'CPN-10', code: 'DIWALI26', headline: '₹750 OFF', type: 'fixed', value: 750, status: 'Expired', minOrder: 5000, scope: 'Festive Bundle', uses: 112, maxUses: 150, expires: 'Oct 29, 2026', torn: false },
];

export const INITIAL_EVENTS = [
  { id: 'EVT-1', day: 2, title: 'Cycle count — Drop 02', type: 'Store', time: '10:00 AM', color: '#F59E0B' },
  { id: 'EVT-2', day: 3, title: 'Blue Dart pickup · FS-10477', type: 'Shipment', time: '02:30 PM', color: '#38BDF8' },
  { id: 'EVT-3', day: 5, title: 'Bombay Closet Co wholesale prep', type: 'Deadline', time: '05:00 PM', color: '#F43F5E' },
  { id: 'EVT-4', day: 6, title: 'Email weekend sale launch', type: 'Promotion', time: '09:00 AM', color: '#A78BFA' },
  { id: 'EVT-5', day: 7, title: 'Weekend Pop-up Studio', type: 'Appointment', time: '11:00 AM', color: '#10B981' },
  { id: 'EVT-6', day: 9, title: 'Restock deadline — Halo Cap', type: 'Deadline', time: '04:00 PM', color: '#F43F5E' },
  { id: 'EVT-7', day: 12, title: 'Drop 02 photo shoot', type: 'Launch', time: '01:00 PM', color: '#EC4899' },
  { id: 'EVT-8', day: 14, title: 'Email waitlist VIP preview', type: 'Promotion', time: '06:00 PM', color: '#A78BFA' },
  { id: 'EVT-9', day: 16, title: 'Drop 03: Street basics', type: 'Launch', time: '12:00 PM', color: '#10B981' },
  { id: 'EVT-10', day: 18, title: 'Delivery · FS-10481 ETA', type: 'Delivery', time: '03:00 PM', color: '#22C55E' },
  { id: 'EVT-11', day: 20, title: 'Bombay Closet Co · Restock', type: 'Store', time: '11:30 AM', color: '#F59E0B' },
  { id: 'EVT-12', day: 27, title: 'Black Friday — New drop live', type: 'Launch', time: '08:00 AM', color: '#EC4899' },
];

export const STORE_PRODUCTS = [
  { id: 'PRD-1', name: 'Bad Influence Tee', category: 'Heavyweight Tees', price: 1899, stock: 42, sold: 184, status: 'In stock', color: '#18181B' },
  { id: 'PRD-2', name: 'Cloud 9 Heavyweight Tee', category: 'Heavyweight Tees', price: 2199, stock: 19, sold: 146, status: 'Low stock', color: '#27272A' },
  { id: 'PRD-3', name: 'Void of Nothing Tee', category: 'Graphic Tees', price: 1799, stock: 68, sold: 129, status: 'In stock', color: '#09090B' },
  { id: 'PRD-4', name: 'Halo Cap (Washed)', category: 'Headwear', price: 1299, stock: 11, sold: 212, status: 'Low stock', color: '#3F3F46' },
  { id: 'PRD-5', name: 'Oversized Acid Hoodie', category: 'Outerwear', price: 3899, stock: 27, sold: 98, status: 'In stock', color: '#1E293B' },
  { id: 'PRD-6', name: 'Distressed Varsity Jacket', category: 'Outerwear', price: 5499, stock: 7, sold: 54, status: 'Low stock', color: '#312E81' },
];

export const PRESET_PRODUCTS = {
  'fallen-saints': STORE_PRODUCTS,
  'full-apparel': [
    { id: 'CC-1', name: 'Panel 04 Graphic Tee', category: 'Graphic Tees', price: 2299, stock: 54, sold: 173, status: 'In stock', color: '#312E81' },
    { id: 'CC-2', name: 'Ink Splash Boxy Sweatshirt', category: 'Fleece', price: 3699, stock: 14, sold: 118, status: 'Low stock', color: '#1E1B4B' },
    { id: 'CC-3', name: 'Halftone Denim Overshirt', category: 'Outerwear', price: 4499, stock: 31, sold: 84, status: 'In stock', color: '#3730A3' },
    { id: 'CC-4', name: 'Canvas Issue Tote', category: 'Accessories', price: 1199, stock: 88, sold: 245, status: 'In stock', color: '#4338CA' },
  ],
  footwear: [
    { id: 'SL-1', name: 'Apex Trail Runner v2', category: 'Trail Runners', price: 6899, stock: 24, sold: 132, status: 'In stock', color: '#78350F' },
    { id: 'SL-2', name: 'Carbon Knit Low-Top', category: 'Lifestyle', price: 5499, stock: 9, sold: 194, status: 'Low stock', color: '#92400E' },
    { id: 'SL-3', name: 'Monolith Court Sneaker', category: 'Court', price: 4999, stock: 41, sold: 165, status: 'In stock', color: '#451A03' },
    { id: 'SL-4', name: 'Compression Crew Socks', category: 'Accessories', price: 799, stock: 120, sold: 340, status: 'In stock', color: '#B45309' },
  ],
  beauty: [
    { id: 'VD-1', name: 'Rosehip Barrier Serum', category: 'Skincare', price: 2499, stock: 38, sold: 260, status: 'In stock', color: '#831843' },
    { id: 'VD-2', name: 'Dew Glass Cloud Cream', category: 'Moisturizers', price: 1999, stock: 12, sold: 215, status: 'Low stock', color: '#9D174D' },
    { id: 'VD-3', name: 'Silk Peptide Lip Glaze', category: 'Lip Care', price: 1099, stock: 74, sold: 410, status: 'In stock', color: '#BE185D' },
    { id: 'VD-4', name: 'Botanical Night Mist', category: 'Tonics', price: 1599, stock: 29, sold: 142, status: 'In stock', color: '#500724' },
  ],
  home: [
    { id: 'KH-1', name: 'Matte Ceramic Pour-Over', category: 'Coffee Rituals', price: 2899, stock: 33, sold: 158, status: 'In stock', color: '#0C4A6E' },
    { id: 'KH-2', name: 'Warm Halo Table Lamp', category: 'Lighting', price: 4599, stock: 8, sold: 94, status: 'Low stock', color: '#075985' },
    { id: 'KH-3', name: 'Linen Table Runner', category: 'Textiles', price: 1799, stock: 45, sold: 112, status: 'In stock', color: '#0369A1' },
    { id: 'KH-4', name: 'Stoneware Espresso Pair', category: 'Drinkware', price: 1499, stock: 61, sold: 204, status: 'In stock', color: '#082F49' },
  ],
};

export const REVENUE_SPARKLINE = [
  18, 22, 16, 28, 34, 29, 41, 37, 45, 39,
  52, 48, 44, 58, 63, 55, 68, 61, 74, 69,
  77, 72, 84, 79, 88, 81, 91, 86, 94, 98,
];

export const SALES_CALENDAR_DAYS = Array.from({ length: 30 }, (_, i) => {
  const day = i + 1;
  const seed = ((day * 37) % 19) + 4;
  const revenue = Math.round((14 + seed * 1.9 + (day === 2 ? 12 : 0)) * 1000);
  const orders = Math.round(revenue / 2950);
  return {
    day,
    label: `Nov ${day}`,
    revenue,
    orders,
    isToday: day === 2,
    intensity: Math.min(4, Math.floor((revenue - 15000) / 11000)),
  };
});

export const INITIAL_FEED = [
  { id: 'FD-1', type: 'Orders', title: 'Tara Menon placed #FS-10482', detail: '2 items · Mumbai · Express', amount: 4290, time: 'Just now' },
  { id: 'FD-2', type: 'Payments', title: 'Aarav Mehta paid via UPI', detail: 'TXN-88414 · Instant capture', amount: 5047, time: '4m ago' },
  { id: 'FD-3', type: 'Refunds', title: 'Refund issued for Tara M.', detail: 'Size exchange · TXN-88415', amount: -1558, time: '18m ago' },
  { id: 'FD-4', type: 'Payments', title: 'Vikram Joshi payment failed', detail: '3DS OTP timeout · Retry sent', amount: 3188, time: '41m ago' },
  { id: 'FD-5', type: 'Orders', title: 'Blue Dart picked up 4 parcels', detail: 'Manifest #BD-1102 closed', amount: 18400, time: '1h ago' },
];
