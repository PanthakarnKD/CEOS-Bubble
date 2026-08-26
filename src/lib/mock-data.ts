export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  stock: number;
  maxStock: number;
  unit: string;
  minLevel: number;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
}

export const bubbleTeaInventory: InventoryItem[] = [
  { id: 'INV-001', name: 'ใบชาไต้หวัน (พรีเมียม)', category: 'วัตถุดิบหลัก', stock: 12, maxStock: 20, unit: 'kg', minLevel: 5, status: 'In Stock' },
  { id: 'INV-002', name: 'ใบชาเขียวมะลิ', category: 'วัตถุดิบหลัก', stock: 8, maxStock: 15, unit: 'kg', minLevel: 3, status: 'In Stock' },
  { id: 'INV-003', name: 'ไข่มุกดำ (Tapioca Pearls)', category: 'ท็อปปิ้ง', stock: 3, maxStock: 25, unit: 'kg', minLevel: 5, status: 'Low Stock' },
  { id: 'INV-004', name: 'บุกบราวน์ชูการ์', category: 'ท็อปปิ้ง', stock: 15, maxStock: 20, unit: 'ถุง', minLevel: 5, status: 'In Stock' },
  { id: 'INV-005', name: 'ไซรัปน้ำตาลทรายแดง', category: 'น้ำเชื่อม', stock: 2, maxStock: 10, unit: 'ขวด', minLevel: 4, status: 'Low Stock' },
  { id: 'INV-006', name: 'นมข้นจืด', category: 'นม/ครีม', stock: 45, maxStock: 60, unit: 'กระป๋อง', minLevel: 20, status: 'In Stock' },
  { id: 'INV-007', name: 'ครีมเทียม', category: 'นม/ครีม', stock: 0, maxStock: 15, unit: 'ถุง', minLevel: 10, status: 'Out of Stock' },
  { id: 'INV-008', name: 'แก้วพลาสติก PET 16oz', category: 'บรรจุภัณฑ์', stock: 2500, maxStock: 3000, unit: 'ใบ', minLevel: 1000, status: 'In Stock' },
  { id: 'INV-009', name: 'แก้วพลาสติก PET 22oz', category: 'บรรจุภัณฑ์', stock: 1800, maxStock: 3000, unit: 'ใบ', minLevel: 1000, status: 'In Stock' },
  { id: 'INV-010', name: 'หลอดไข่มุก (ซีลแยก)', category: 'บรรจุภัณฑ์', stock: 3000, maxStock: 4000, unit: 'เส้น', minLevel: 1500, status: 'In Stock' },
];

export const salesByPeriod = {
  today: [
    { label: '08:00', sales: 1200, cups: 20 },
    { label: '10:00', sales: 2500, cups: 42 },
    { label: '12:00', sales: 5800, cups: 96 },
    { label: '14:00', sales: 4200, cups: 70 },
    { label: '16:00', sales: 6500, cups: 108 },
    { label: '18:00', sales: 3800, cups: 63 },
    { label: '20:00', sales: 1500, cups: 25 },
  ],
  '7days': [
    { label: 'จันทร์', sales: 21500, cups: 360 },
    { label: 'อังคาร', sales: 19800, cups: 330 },
    { label: 'พุธ', sales: 24200, cups: 405 },
    { label: 'พฤหัส', sales: 22800, cups: 380 },
    { label: 'ศุกร์', sales: 31500, cups: 525 },
    { label: 'เสาร์', sales: 38200, cups: 635 },
    { label: 'อาทิตย์', sales: 34600, cups: 575 },
  ],
  '30days': [
    { label: 'สัปดาห์ 1', sales: 158000, cups: 2630 },
    { label: 'สัปดาห์ 2', sales: 172000, cups: 2865 },
    { label: 'สัปดาห์ 3', sales: 189000, cups: 3150 },
    { label: 'สัปดาห์ 4', sales: 204000, cups: 3400 },
  ],
};

export const menuCategories = [
  { id: 'all', name: 'ทุกเมนู (All Menus)' },
  { id: 'milktea', name: 'ชานม (Milk Tea)' },
  { id: 'greentea', name: 'ชาเขียว/ผลไม้ (Green & Fruit Tea)' },
  { id: 'freshmilk', name: 'นมสด & โกโก้ (Fresh Milk & Cocoa)' },
  { id: 'special', name: 'เมนูซิกเนเจอร์ (Signatures)' },
];

export const productsByCategory = {
  all: [
    { id: 'p1', name: 'ชานมไต้หวันไข่มุก', category: 'milktea', sales: 245, revenue: 14700, growth: '+15%' },
    { id: 'p2', name: 'นมสดบราวน์ชูการ์พ่นไฟ', category: 'freshmilk', sales: 156, revenue: 11700, growth: '+22%' },
    { id: 'p3', name: 'ชาเขียวมะลิใส', category: 'greentea', sales: 180, revenue: 9000, growth: '+8%' },
    { id: 'p4', name: 'ชาไทยเย็นต้นตำรับ', category: 'milktea', sales: 124, revenue: 7440, growth: '+5%' },
    { id: 'p5', name: 'มัทฉะลาเต้พรีเมียม', category: 'greentea', sales: 98, revenue: 7350, growth: '+12%' },
    { id: 'p6', name: 'ดาร์กโกโก้เข้มข้น', category: 'freshmilk', sales: 85, revenue: 5100, growth: '+3%' },
    { id: 'p7', name: 'ชาพีชเลมอนเจลลี่', category: 'special', sales: 92, revenue: 5980, growth: '+18%' },
  ],
  milktea: [
    { id: 'p1', name: 'ชานมไต้หวันไข่มุก', category: 'milktea', sales: 245, revenue: 14700, growth: '+15%' },
    { id: 'p4', name: 'ชาไทยเย็นต้นตำรับ', category: 'milktea', sales: 124, revenue: 7440, growth: '+5%' },
    { id: 'p8', name: 'ชานมฮ่องกง', category: 'milktea', sales: 76, revenue: 4940, growth: '+6%' },
  ],
  greentea: [
    { id: 'p3', name: 'ชาเขียวมะลิใส', category: 'greentea', sales: 180, revenue: 9000, growth: '+8%' },
    { id: 'p5', name: 'มัทฉะลาเต้พรีเมียม', category: 'greentea', sales: 98, revenue: 7350, growth: '+12%' },
    { id: 'p9', name: 'ชาเขียวเสาวรส', category: 'greentea', sales: 64, revenue: 3520, growth: '+10%' },
  ],
  freshmilk: [
    { id: 'p2', name: 'นมสดบราวน์ชูการ์พ่นไฟ', category: 'freshmilk', sales: 156, revenue: 11700, growth: '+22%' },
    { id: 'p6', name: 'ดาร์กโกโก้เข้มข้น', category: 'freshmilk', sales: 85, revenue: 5100, growth: '+3%' },
    { id: 'p10', name: 'นมสดสตรอว์เบอร์รี่ลาวา', category: 'freshmilk', sales: 72, revenue: 5400, growth: '+14%' },
  ],
  special: [
    { id: 'p7', name: 'ชาพีชเลมอนเจลลี่', category: 'special', sales: 92, revenue: 5980, growth: '+18%' },
    { id: 'p11', name: 'ชานมชีสพ่นไฟ', category: 'special', sales: 88, revenue: 7040, growth: '+25%' },
  ],
};

export interface RecentOrderItem {
  id: string;
  item: string;
  total: number;
  status: string;
  time: string;
}

export const recentOrders: RecentOrderItem[] = [
  { id: '#14205', item: 'ชานมไต้หวันไข่มุก (หวาน 50%)', total: 60, status: 'Completed', time: '2 นาทีที่แล้ว' },
  { id: '#14206', item: 'นมสดบราวน์ชูการ์พ่นไฟ + บุก', total: 85, status: 'Preparing', time: '5 นาทีที่แล้ว' },
  { id: '#14207', item: 'ชาเขียวมะลิใส (ไม่หวาน)', total: 50, status: 'Preparing', time: '7 นาทีที่แล้ว' },
  { id: '#14208', item: 'ชาไทยเย็น x2', total: 120, status: 'Completed', time: '15 นาทีที่แล้ว' },
];

export const sweetnessPreferences = [
  { name: '0% (ไม่หวานเลย)', value: 10 },
  { name: '25% (หวานน้อยมาก)', value: 25 },
  { name: '50% (หวานน้อย)', value: 45 },
  { name: '100% (หวานปกติ)', value: 15 },
  { name: '125% (หวานมาก)', value: 5 },
];

export const profitLossMonthly = [
  { month: 'เม.ย. (M1 เปิดร้าน)', revenue: 340000, cogs: 122000, opex: 145000, profit: 73000, cups: 5660 },
  { month: 'พ.ค. (M2 เติบโต)', revenue: 385000, cogs: 135000, opex: 132000, profit: 118000, cups: 6410 },
  { month: 'มิ.ย. (M3 ปัจจุบัน)', revenue: 430000, cogs: 148000, opex: 138000, profit: 144000, cups: 7160 },
];

export const expenseBreakdown = [
  { name: 'ต้นทุนวัตถุดิบ & ชา (COGS)', amount: 148000, percentage: 34, color: 'var(--color-pastel-orange)' },
  { name: 'ค่า GP เดลิเวอรี่ (Grab / Lineman 30%)', amount: 81000, percentage: 19, color: 'var(--color-pastel-blue)' },
  { name: 'เงินเดือน & ค่าจ้างบาริสต้า (3 คน)', amount: 72000, percentage: 17, color: 'var(--color-pastel-green)' },
  { name: 'ค่าเช่าพื้นที่ร้านชานม', amount: 45000, percentage: 11, color: 'var(--color-pastel-yellow)' },
  { name: 'ค่าน้ำ-ค่าไฟแอร์-น้ำแข็งหลอด', amount: 27000, percentage: 6, color: 'var(--color-pastel-red)' },
  { name: 'ภาษีมูลค่าเพิ่ม VAT 7% & ภาษีป้าย', amount: 22200, percentage: 5, color: 'oklch(0.7 0.1 300)' },
  { name: 'บรรจุภัณฑ์ แก้วสกรีนโลโก้/หลอด', amount: 24800, percentage: 6, color: 'oklch(0.65 0.15 150)' },
  { name: 'การตลาด ยิงแอด & โปรโมชั่น', amount: 8000, percentage: 2, color: 'oklch(0.6 0.15 180)' },
];

export const plPeriodSummary = {
  this_month: {
    revenue: 430000,
    cogs: 148000,
    grossProfit: 282000,
    grossMargin: 65.6,
    opex: 138000,
    netProfit: 144000,
    netMargin: 33.5,
    growth: '+11.7%',
    cupsSold: 7160,
    avgProfitPerCup: 20.1,
  },
  last_month: {
    revenue: 385000,
    cogs: 135000,
    grossProfit: 250000,
    grossMargin: 64.9,
    opex: 132000,
    netProfit: 118000,
    netMargin: 30.6,
    growth: '+13.2%',
    cupsSold: 6410,
    avgProfitPerCup: 18.4,
  },
  this_year: {
    revenue: 1155000,
    cogs: 405000,
    grossProfit: 750000,
    grossMargin: 64.9,
    opex: 415000,
    netProfit: 335000,
    netMargin: 29.0,
    growth: '+26.5%',
    cupsSold: 19230,
    avgProfitPerCup: 17.4,
  },
};

export interface ExpenseItem {
  id: string;
  title: string;
  category: 'ค่าเช่าพื้นที่' | 'ภาษีและธรรมเนียม' | 'วัตถุดิบ & สินค้า' | 'เงินเดือน & ค่าจ้าง' | 'ค่าสาธารณูปโภค' | 'ค่า GP เดลิเวอรี่' | 'การตลาด & โฆษณา' | 'อื่นๆ/เบ็ดเตล็ด';
  amount: number;
  date: string;
  paymentMethod: 'โอนเงิน / QR' | 'เงินสด' | 'บัตรเครดิต' | 'หักบัญชีอัตโนมัติ';
  payee: string;
  status: 'ชำระแล้ว' | 'รอชำระ' | 'ตั้งเวลาจ่าย';
  isRecurring: boolean;
  notes?: string;
}

export const initialExpenses: ExpenseItem[] = [
  // ================= เดือนที่ 3: มิถุนายน 2026 (ปัจจุบัน) =================
  {
    id: 'EXP-024',
    title: 'เงินเดือนบาริสต้าประจำร้าน (3 คน ประจำงวด มิ.ย.)',
    category: 'เงินเดือน & ค่าจ้าง',
    amount: 54000,
    date: '2026-06-25',
    paymentMethod: 'โอนเงิน / QR',
    payee: 'ทีมบาริสต้าหน้าร้าน',
    status: 'รอชำระ',
    isRecurring: true,
    notes: 'ตัดรอบจ่ายทุกวันที่ 28 ของเดือน',
  },
  {
    id: 'EXP-023',
    title: 'ค่าจ้างพนักงาน Part-time ช่วงเย็น & เสาร์-อาทิตย์',
    category: 'เงินเดือน & ค่าจ้าง',
    amount: 18000,
    date: '2026-06-25',
    paymentMethod: 'โอนเงิน / QR',
    payee: 'น้องพนักงาน Part-time 2 คน',
    status: 'รอชำระ',
    isRecurring: true,
    notes: '300 ชม. x 60 บ./ชม.',
  },
  {
    id: 'EXP-022',
    title: 'ค่าธรรมเนียม GP GrabFood & LINE MAN (รอบสัปดาห์ที่ 3)',
    category: 'ค่า GP เดลิเวอรี่',
    amount: 28500,
    date: '2026-06-21',
    paymentMethod: 'หักบัญชีอัตโนมัติ',
    payee: 'Grab & LINE MAN Delivery',
    status: 'ชำระแล้ว',
    isRecurring: true,
    notes: 'หัก 30% จากยอดขายเดลิเวอรี่',
  },
  {
    id: 'EXP-021',
    title: 'ค่าน้ำประปา + น้ำแข็งหลอดกรองสะอาดส่งรายวัน',
    category: 'ค่าสาธารณูปโภค',
    amount: 7500,
    date: '2026-06-20',
    paymentMethod: 'โอนเงิน / QR',
    payee: 'โรงน้ำแข็งเพชรทอง & กปน.',
    status: 'ชำระแล้ว',
    isRecurring: true,
    notes: 'น้ำแข็งหลอดสะอาดวันละ 4 กระสอบ',
  },
  {
    id: 'EXP-020',
    title: 'ค่าไฟฟ้าประจำเดือน (แอร์ 3 ตัว + ตู้แช่เย็น 4 ตู้)',
    category: 'ค่าสาธารณูปโภค',
    amount: 19500,
    date: '2026-06-18',
    paymentMethod: 'หักบัญชีอัตโนมัติ',
    payee: 'การไฟฟ้านครหลวง (MEA)',
    status: 'ชำระแล้ว',
    isRecurring: true,
    notes: 'เปิดแอร์ 10:00 - 20:30 น.',
  },
  {
    id: 'EXP-019',
    title: 'ภาษีมูลค่าเพิ่ม ภ.พ.30 (VAT 7% ประจำงวด พ.ค. ยื่น มิ.ย.)',
    category: 'ภาษีและธรรมเนียม',
    amount: 18450,
    date: '2026-06-15',
    paymentMethod: 'หักบัญชีอัตโนมัติ',
    payee: 'กรมสรรพากร',
    status: 'ชำระแล้ว',
    isRecurring: true,
    notes: 'ยื่นผ่านระบบ e-Filing เรียบร้อย',
  },
  {
    id: 'EXP-018',
    title: 'สั่งซื้อแก้วพิมพ์ลายโลโก้ร้าน 22oz (5,000 ใบ) + หลอดหุ้มซอง',
    category: 'วัตถุดิบ & สินค้า',
    amount: 16500,
    date: '2026-06-12',
    paymentMethod: 'โอนเงิน / QR',
    payee: 'บริษัท พลาสติกคัพ โปรดักส์ จำกัด',
    status: 'ชำระแล้ว',
    isRecurring: false,
    notes: 'สต๊อกแก้วสำหรับ 1 เดือน มีใบกำกับภาษี',
  },
  {
    id: 'EXP-017',
    title: 'ภาษีเงินได้หัก ณ ที่จ่าย ภ.ง.ด.3 (ค่าจ้างบริการช่าง 3%)',
    category: 'ภาษีและธรรมเนียม',
    amount: 1350,
    date: '2026-06-07',
    paymentMethod: 'โอนเงิน / QR',
    payee: 'กรมสรรพากร',
    status: 'ชำระแล้ว',
    isRecurring: true,
    notes: 'หัก ณ ที่จ่าย ค่าบริการตรวจเช็คระบบกรองน้ำ',
  },
  {
    id: 'EXP-016',
    title: 'สั่งซื้อใบชาไต้หวันพรีเมียม (20kg) + ผงมัทฉะอุจิ (5kg)',
    category: 'วัตถุดิบ & สินค้า',
    amount: 34500,
    date: '2026-06-05',
    paymentMethod: 'โอนเงิน / QR',
    payee: 'Taiwan Royal Tea Importer',
    status: 'ชำระแล้ว',
    isRecurring: false,
    notes: 'ล็อตชาเกรด A สำหรับเดือนมิถุนายน',
  },
  {
    id: 'EXP-015',
    title: 'ค่าเช่าพื้นที่ร้านชานม (ประจำเดือน มิ.ย.)',
    category: 'ค่าเช่าพื้นที่',
    amount: 45000,
    date: '2026-06-01',
    paymentMethod: 'โอนเงิน / QR',
    payee: 'บริษัท ซีพี เอสเตท จำกัด (ผู้ให้เช่า)',
    status: 'ชำระแล้ว',
    isRecurring: true,
    notes: 'สัญญาเช่า 3 ปี รวมภาษีโรงเรือน/ที่ดินแล้ว',
  },

  // ================= เดือนที่ 2: พฤษภาคม 2026 (เปิดเทอม & เติบโต) =================
  {
    id: 'EXP-014',
    title: 'เงินเดือนบาริสต้าประจำ + Part-time (ประจำงวด พ.ค.)',
    category: 'เงินเดือน & ค่าจ้าง',
    amount: 72000,
    date: '2026-05-28',
    paymentMethod: 'โอนเงิน / QR',
    payee: 'ทีมพนักงานร้านชานม',
    status: 'ชำระแล้ว',
    isRecurring: true,
    notes: 'จ่ายครบทุกอัตรา',
  },
  {
    id: 'EXP-013',
    title: 'ค่าธรรมเนียม GP Grab / Lineman ประจำงวด พ.ค.',
    category: 'ค่า GP เดลิเวอรี่',
    amount: 25800,
    date: '2026-05-22',
    paymentMethod: 'หักบัญชีอัตโนมัติ',
    payee: 'Grab & LINE MAN',
    status: 'ชำระแล้ว',
    isRecurring: true,
    notes: 'ยอดออเดอร์เดลิเวอรี่โตขึ้น 20%',
  },
  {
    id: 'EXP-012',
    title: 'ค่าไฟฟ้าประจำเดือน พ.ค. (ช่วงอากาศร้อนจัด)',
    category: 'ค่าสาธารณูปโภค',
    amount: 21200,
    date: '2026-05-18',
    paymentMethod: 'หักบัญชีอัตโนมัติ',
    payee: 'การไฟฟ้านครหลวง (MEA)',
    status: 'ชำระแล้ว',
    isRecurring: true,
    notes: 'ค่าไฟสูงขึ้นเนื่องจากสภาพอากาศ',
  },
  {
    id: 'EXP-011',
    title: 'ภาษีมูลค่าเพิ่ม ภ.พ.30 (VAT 7% ประจำงวด เม.ย. ยื่น พ.ค.)',
    category: 'ภาษีและธรรมเนียม',
    amount: 16200,
    date: '2026-05-15',
    paymentMethod: 'หักบัญชีอัตโนมัติ',
    payee: 'กรมสรรพากร',
    status: 'ชำระแล้ว',
    isRecurring: true,
    notes: 'ชำระผ่าน e-Filing ธนาคารกสิกรไทย',
  },
  {
    id: 'EXP-010',
    title: 'สั่งซื้อไข่มุกดำ Tapioca (50kg) + บุกบราวน์ชูการ์ (30 ถุง)',
    category: 'วัตถุดิบ & สินค้า',
    amount: 19800,
    date: '2026-05-10',
    paymentMethod: 'โอนเงิน / QR',
    payee: 'บริษัท ฟู้ดอินโนเวชั่น ซัพพลาย จำกัด',
    status: 'ชำระแล้ว',
    isRecurring: false,
    notes: 'ท็อปปิ้งขายดีช่วงเปิดเทอม',
  },
  {
    id: 'EXP-009',
    title: 'ยิงแอด Facebook & TikTok โปรโมชั่นเปิดเทอม ลด 10 บาท',
    category: 'การตลาด & โฆษณา',
    amount: 5500,
    date: '2026-05-08',
    paymentMethod: 'บัตรเครดิต',
    payee: 'Meta Ads & TikTok For Business',
    status: 'ชำระแล้ว',
    isRecurring: false,
    notes: 'เข้าถึงกลุ่มเป้าหมายนักเรียน-นักศึกษา 25,000 คน',
  },
  {
    id: 'EXP-008',
    title: 'ค่าเช่าพื้นที่ร้านชานม (ประจำเดือน พ.ค.)',
    category: 'ค่าเช่าพื้นที่',
    amount: 45000,
    date: '2026-05-01',
    paymentMethod: 'โอนเงิน / QR',
    payee: 'บริษัท ซีพี เอสเตท จำกัด (ผู้ให้เช่า)',
    status: 'ชำระแล้ว',
    isRecurring: true,
    notes: 'จ่ายตรงเวลาตามสัญญา',
  },

  // ================= เดือนที่ 1: เมษายน 2026 (เปิดร้าน Grand Opening & สงกรานต์) =================
  {
    id: 'EXP-007',
    title: 'เงินเดือนพนักงานงวดเดือนแรก (เม.ย.)',
    category: 'เงินเดือน & ค่าจ้าง',
    amount: 68000,
    date: '2026-04-28',
    paymentMethod: 'โอนเงิน / QR',
    payee: 'ทีมพนักงานเปิดร้านใหม่',
    status: 'ชำระแล้ว',
    isRecurring: true,
    notes: 'รวมเบี้ยขยันช่วงเทศกาลสงกรานต์',
  },
  {
    id: 'EXP-006',
    title: 'ค่าธรรมเนียม GP เดลิเวอรี่งวด เม.ย.',
    category: 'ค่า GP เดลิเวอรี่',
    amount: 18200,
    date: '2026-04-22',
    paymentMethod: 'หักบัญชีอัตโนมัติ',
    payee: 'Grab & LINE MAN',
    status: 'ชำระแล้ว',
    isRecurring: true,
    notes: 'ช่วงเริ่มเปิดระบบรับออเดอร์ออนไลน์',
  },
  {
    id: 'EXP-005',
    title: 'ค่าไฟฟ้า + ค่าน้ำประปา & น้ำแข็งหลอดงวดเปิดร้าน',
    category: 'ค่าสาธารณูปโภค',
    amount: 24500,
    date: '2026-04-18',
    paymentMethod: 'โอนเงิน / QR',
    payee: 'กฟน. & กปน.',
    status: 'ชำระแล้ว',
    isRecurring: true,
    notes: 'ใช้น้ำแข็งเยอะมากช่วงเทศกาลสงกรานต์',
  },
  {
    id: 'EXP-004',
    title: 'ภาษีป้ายหน้าร้านชานม (ชำระประจำปี 2026)',
    category: 'ภาษีและธรรมเนียม',
    amount: 2400,
    date: '2026-04-10',
    paymentMethod: 'โอนเงิน / QR',
    payee: 'สำนักงานเขต / เทศบาล',
    status: 'ชำระแล้ว',
    isRecurring: false,
    notes: 'ป้ายไฟ LED ภาษาไทยคู่ภาษาอังกฤษ',
  },
  {
    id: 'EXP-003',
    title: 'จัดทำป้ายเมนูไฟ, สแตนดี้ X-Stand และของแจกเปิดร้าน 1 แถม 1',
    category: 'การตลาด & โฆษณา',
    amount: 14500,
    date: '2026-04-04',
    paymentMethod: 'โอนเงิน / QR',
    payee: 'ร้านป้ายและกราฟิกดีไซน์มีเดีย',
    status: 'ชำระแล้ว',
    isRecurring: false,
    notes: 'งานพิมพ์ประชาสัมพันธ์ Grand Opening',
  },
  {
    id: 'EXP-002',
    title: 'สั่งซื้อวัตถุดิบล็อตใหญ่ตั้งต้น (ชา, ไซรัป, นม, ท็อปปิ้ง, ครีมเทียม)',
    category: 'วัตถุดิบ & สินค้า',
    amount: 58000,
    date: '2026-04-02',
    paymentMethod: 'โอนเงิน / QR',
    payee: 'รวมซัพพลายเออร์วัตถุดิบชานม',
    status: 'ชำระแล้ว',
    isRecurring: false,
    notes: 'สต๊อกเปิดร้านวันแรกและสำรองช่วงสงกรานต์',
  },
  {
    id: 'EXP-001',
    title: 'ค่าเช่าพื้นที่ร้านชานม (ประจำเดือน เม.ย. งวดเปิดร้าน)',
    category: 'ค่าเช่าพื้นที่',
    amount: 45000,
    date: '2026-04-01',
    paymentMethod: 'โอนเงิน / QR',
    payee: 'บริษัท ซีพี เอสเตท จำกัด (ผู้ให้เช่า)',
    status: 'ชำระแล้ว',
    isRecurring: true,
    notes: 'งวดชำระเดือนแรกตามสัญญา',
  },
];

export interface OrderItemDetail {
  name: string;
  qty: number;
  price: number;
  sweetness: string;
  topping: string;
}

export interface OrderHistoryItem {
  id: string;
  datetime: string;
  channel: 'หน้าร้าน (Walk-in)' | 'GrabFood' | 'LINE MAN' | 'ShopeeFood';
  paymentMethod: 'สแกน QR / PromptPay' | 'เงินสด' | 'บัตรเครดิต' | 'ตัดบัตรออนไลน์';
  items: OrderItemDetail[];
  subtotal: number;
  discount: number;
  total: number;
  status: 'เสร็จสิ้น' | 'กำลังชง' | 'ยกเลิก';
  customerName: string;
  customerPhone?: string;
  barista: string;
  queueNo: number;
}

export const salesOrderHistory: OrderHistoryItem[] = [
  {
    id: '#BT-14220',
    datetime: '2026-06-25 15:42',
    channel: 'หน้าร้าน (Walk-in)',
    paymentMethod: 'สแกน QR / PromptPay',
    items: [
      { name: 'ชานมไต้หวันต้นตำรับ', qty: 2, price: 55, sweetness: '50% (หวานน้อย)', topping: 'ไข่มุกดำ Tapioca (+10฿)' },
      { name: 'นมสดบราวน์ชูการ์พ่นไฟ', qty: 1, price: 75, sweetness: '25% (หวานน้อยมาก)', topping: 'บุกบราวน์ชูการ์ (+15฿)' },
    ],
    subtotal: 220,
    discount: 0,
    total: 220,
    status: 'เสร็จสิ้น',
    customerName: 'คุณแพรว (สมาชิก VIP)',
    customerPhone: '089-123-4567',
    barista: 'บาริสต้าพลอย',
    queueNo: 48,
  },
  {
    id: '#BT-14219',
    datetime: '2026-06-25 15:35',
    channel: 'GrabFood',
    paymentMethod: 'ตัดบัตรออนไลน์',
    items: [
      { name: 'ชาเขียวมะลิใส', qty: 2, price: 50, sweetness: '0% (ไม่หวานเลย)', topping: 'ว่านหางจระเข้ (+10฿)' },
      { name: 'มัทฉะลาเต้พรีเมียม', qty: 1, price: 75, sweetness: '50% (หวานน้อย)', topping: 'ไม่ใส่ท็อปปิ้ง' },
    ],
    subtotal: 195,
    discount: 20,
    total: 175,
    status: 'เสร็จสิ้น',
    customerName: 'Grab Rider: สมชาย (#GR-8912)',
    barista: 'บาริสต้าต้น',
    queueNo: 47,
  },
  {
    id: '#BT-14218',
    datetime: '2026-06-25 15:20',
    channel: 'LINE MAN',
    paymentMethod: 'ตัดบัตรออนไลน์',
    items: [
      { name: 'ชานมชีสพ่นไฟซิกเนเจอร์', qty: 2, price: 80, sweetness: '50% (หวานน้อย)', topping: 'ไข่มุกดำ (+10฿)' },
    ],
    subtotal: 180,
    discount: 0,
    total: 180,
    status: 'เสร็จสิ้น',
    customerName: 'LINE MAN Rider: วิชัย (#LM-4402)',
    barista: 'บาริสต้าพลอย',
    queueNo: 46,
  },
  {
    id: '#BT-14217',
    datetime: '2026-06-25 15:10',
    channel: 'หน้าร้าน (Walk-in)',
    paymentMethod: 'เงินสด',
    items: [
      { name: 'ชาไทยเย็นต้นตำรับ', qty: 1, price: 60, sweetness: '100% (หวานปกติ)', topping: 'ไข่มุกดำ (+10฿)' },
    ],
    subtotal: 70,
    discount: 0,
    total: 70,
    status: 'เสร็จสิ้น',
    customerName: 'ลูกค้าทั่วไป (Walk-in)',
    barista: 'บาริสต้าต้น',
    queueNo: 45,
  },
  {
    id: '#BT-14216',
    datetime: '2026-06-25 14:55',
    channel: 'หน้าร้าน (Walk-in)',
    paymentMethod: 'สแกน QR / PromptPay',
    items: [
      { name: 'ชานมไต้หวันไข่มุก', qty: 1, price: 60, sweetness: '50% (หวานน้อย)', topping: 'ไข่มุกดำ' },
      { name: 'ดาร์กโกโก้เข้มข้น', qty: 1, price: 60, sweetness: '25% (หวานน้อยมาก)', topping: 'บุกบราวน์ชูการ์ (+15฿)' },
    ],
    subtotal: 135,
    discount: 10,
    total: 125,
    status: 'เสร็จสิ้น',
    customerName: 'คุณกิตติศักดิ์',
    customerPhone: '081-888-9999',
    barista: 'บาริสต้าพลอย',
    queueNo: 44,
  },
  {
    id: '#BT-14215',
    datetime: '2026-06-25 14:30',
    channel: 'ShopeeFood',
    paymentMethod: 'ตัดบัตรออนไลน์',
    items: [
      { name: 'ชาพีชเลมอนเจลลี่', qty: 3, price: 65, sweetness: '50% (หวานน้อย)', topping: 'เจลลี่พีช (+10฿)' },
    ],
    subtotal: 225,
    discount: 30,
    total: 195,
    status: 'เสร็จสิ้น',
    customerName: 'Shopee Rider: อนุชา (#SP-1205)',
    barista: 'บาริสต้าต้น',
    queueNo: 43,
  },
  {
    id: '#BT-14214',
    datetime: '2026-06-25 14:15',
    channel: 'หน้าร้าน (Walk-in)',
    paymentMethod: 'สแกน QR / PromptPay',
    items: [
      { name: 'นมสดสตรอว์เบอร์รี่ลาวา', qty: 2, price: 75, sweetness: '50% (หวานน้อย)', topping: 'บุกใส (+10฿)' },
    ],
    subtotal: 170,
    discount: 0,
    total: 170,
    status: 'เสร็จสิ้น',
    customerName: 'คุณเมย์',
    barista: 'บาริสต้าพลอย',
    queueNo: 42,
  },
  {
    id: '#BT-14213',
    datetime: '2026-06-25 13:50',
    channel: 'GrabFood',
    paymentMethod: 'ตัดบัตรออนไลน์',
    items: [
      { name: 'ชานมไต้หวันไข่มุก x4 เซ็ตปาร์ตี้', qty: 1, price: 220, sweetness: '50% (หวานน้อย)', topping: 'ไข่มุกดำ 4 แก้ว' },
    ],
    subtotal: 220,
    discount: 25,
    total: 195,
    status: 'เสร็จสิ้น',
    customerName: 'Grab Rider: ธีรภัทร (#GR-7741)',
    barista: 'บาริสต้าต้น',
    queueNo: 41,
  },
  {
    id: '#BT-14212',
    datetime: '2026-06-25 13:20',
    channel: 'หน้าร้าน (Walk-in)',
    paymentMethod: 'เงินสด',
    items: [
      { name: 'ชาเขียวเสาวรสสด', qty: 1, price: 55, sweetness: '25% (หวานน้อยมาก)', topping: 'ไม่ใส่ท็อปปิ้ง' },
    ],
    subtotal: 55,
    discount: 0,
    total: 55,
    status: 'เสร็จสิ้น',
    customerName: 'ลูกค้าทั่วไป (Walk-in)',
    barista: 'บาริสต้าพลอย',
    queueNo: 40,
  },
  {
    id: '#BT-14211',
    datetime: '2026-06-25 12:45',
    channel: 'หน้าร้าน (Walk-in)',
    paymentMethod: 'สแกน QR / PromptPay',
    items: [
      { name: 'ชานมไต้หวันไข่มุก', qty: 1, price: 60, sweetness: '50% (หวานน้อย)', topping: 'ไข่มุกดำ' },
    ],
    subtotal: 60,
    discount: 0,
    total: 60,
    status: 'ยกเลิก',
    customerName: 'ลูกค้ารอนาน ขอยกเลิกออเดอร์',
    barista: 'บาริสต้าต้น',
    queueNo: 39,
  },
];

export interface StaffMember {
  id: string;
  name: string;
  nickname: string;
  role: 'ผู้จัดการร้าน' | 'หัวหน้าบาริสต้า' | 'บาริสต้าประจำ' | 'พนักงานพาร์ทไทม์' | 'แคชเชียร์ & บริการ';
  phone: string;
  salaryType: 'เงินเดือนประจำ' | 'รายชั่วโมง (60฿/ชม.)';
  salaryAmount: number;
  shift: 'กะเช้า (09:00 - 18:00)' | 'กะบ่าย-เย็น (12:00 - 21:00)' | 'เสาร์-อาทิตย์ (Weekend)' | 'เต็มวัน (09:30 - 20:30)';
  status: 'กำลังปฏิบัติงาน' | 'พักเบรก' | 'วันหยุด' | 'ลาหยุด';
  startDate: string;
  monthlyCupsBrewed: number;
  rating: number;
  avatarColor: string;
}

export const initialStaffList: StaffMember[] = [
  {
    id: 'EMP-001',
    name: 'พิมพ์ใจ รักดี',
    nickname: 'พลอย',
    role: 'หัวหน้าบาริสต้า',
    phone: '089-112-3344',
    salaryType: 'เงินเดือนประจำ',
    salaryAmount: 20000,
    shift: 'กะเช้า (09:00 - 18:00)',
    status: 'กำลังปฏิบัติงาน',
    startDate: '2026-03-15',
    monthlyCupsBrewed: 2680,
    rating: 4.95,
    avatarColor: 'from-[var(--color-pastel-orange)] to-[var(--color-pastel-red)]',
  },
  {
    id: 'EMP-002',
    name: 'ธนากร ศรีสวัสดิ์',
    nickname: 'ต้น',
    role: 'บาริสต้าประจำ',
    phone: '081-445-6677',
    salaryType: 'เงินเดือนประจำ',
    salaryAmount: 18000,
    shift: 'กะบ่าย-เย็น (12:00 - 21:00)',
    status: 'กำลังปฏิบัติงาน',
    startDate: '2026-03-20',
    monthlyCupsBrewed: 2420,
    rating: 4.88,
    avatarColor: 'from-[var(--color-pastel-blue)] to-[var(--color-pastel-green)]',
  },
  {
    id: 'EMP-003',
    name: 'กานดา ชัยมงคล',
    nickname: 'ดาว',
    role: 'ผู้จัดการร้าน',
    phone: '086-778-9900',
    salaryType: 'เงินเดือนประจำ',
    salaryAmount: 24000,
    shift: 'เต็มวัน (09:30 - 20:30)',
    status: 'กำลังปฏิบัติงาน',
    startDate: '2026-03-01',
    monthlyCupsBrewed: 950,
    rating: 5.0,
    avatarColor: 'from-[var(--color-pastel-yellow)] to-[var(--color-pastel-orange)]',
  },
  {
    id: 'EMP-004',
    name: 'อภิสิทธิ์ วงศ์สว่าง',
    nickname: 'เบนซ์',
    role: 'พนักงานพาร์ทไทม์',
    phone: '092-334-5566',
    salaryType: 'รายชั่วโมง (60฿/ชม.)',
    salaryAmount: 9600, // 160 hrs
    shift: 'กะบ่าย-เย็น (12:00 - 21:00)',
    status: 'พักเบรก',
    startDate: '2026-04-10',
    monthlyCupsBrewed: 1240,
    rating: 4.75,
    avatarColor: 'from-purple-400 to-pink-400',
  },
  {
    id: 'EMP-005',
    name: 'ณิชาพร สุขเกษม',
    nickname: 'มายด์',
    role: 'พนักงานพาร์ทไทม์',
    phone: '095-667-8899',
    salaryType: 'รายชั่วโมง (60฿/ชม.)',
    salaryAmount: 8400, // 140 hrs
    shift: 'เสาร์-อาทิตย์ (Weekend)',
    status: 'วันหยุด',
    startDate: '2026-04-15',
    monthlyCupsBrewed: 980,
    rating: 4.82,
    avatarColor: 'from-emerald-400 to-teal-400',
  },
];

export interface DayShift {
  type: 'กะเช้า' | 'กะบ่าย' | 'เต็มวัน' | 'วันหยุด' | 'ลา';
  time: string;
}

export interface EmployeeSchedule {
  empId: string;
  name: string;
  nickname: string;
  role: string;
  avatarColor: string;
  schedule: {
    mon: DayShift;
    tue: DayShift;
    wed: DayShift;
    thu: DayShift;
    fri: DayShift;
    sat: DayShift;
    sun: DayShift;
  };
  totalHours: number;
}

export const initialWeeklySchedule: EmployeeSchedule[] = [
  {
    empId: 'EMP-001',
    name: 'พิมพ์ใจ รักดี',
    nickname: 'พลอย',
    role: 'หัวหน้าบาริสต้า',
    avatarColor: 'from-[var(--color-pastel-orange)] to-[var(--color-pastel-red)]',
    schedule: {
      mon: { type: 'กะเช้า', time: '09:00-18:00' },
      tue: { type: 'กะเช้า', time: '09:00-18:00' },
      wed: { type: 'กะเช้า', time: '09:00-18:00' },
      thu: { type: 'วันหยุด', time: 'Day Off' },
      fri: { type: 'กะเช้า', time: '09:00-18:00' },
      sat: { type: 'เต็มวัน', time: '09:00-20:30' },
      sun: { type: 'เต็มวัน', time: '09:00-20:30' },
    },
    totalHours: 54,
  },
  {
    empId: 'EMP-002',
    name: 'ธนากร ศรีสวัสดิ์',
    nickname: 'ต้น',
    role: 'บาริสต้าประจำ',
    avatarColor: 'from-[var(--color-pastel-blue)] to-[var(--color-pastel-green)]',
    schedule: {
      mon: { type: 'กะบ่าย', time: '12:00-21:00' },
      tue: { type: 'กะบ่าย', time: '12:00-21:00' },
      wed: { type: 'วันหยุด', time: 'Day Off' },
      thu: { type: 'กะบ่าย', time: '12:00-21:00' },
      fri: { type: 'กะบ่าย', time: '12:00-21:00' },
      sat: { type: 'เต็มวัน', time: '09:00-20:30' },
      sun: { type: 'เต็มวัน', time: '09:00-20:30' },
    },
    totalHours: 54,
  },
  {
    empId: 'EMP-003',
    name: 'กานดา ชัยมงคล',
    nickname: 'ดาว',
    role: 'ผู้จัดการร้าน',
    avatarColor: 'from-[var(--color-pastel-yellow)] to-[var(--color-pastel-orange)]',
    schedule: {
      mon: { type: 'เต็มวัน', time: '09:30-20:30' },
      tue: { type: 'เต็มวัน', time: '09:30-20:30' },
      wed: { type: 'เต็มวัน', time: '09:30-20:30' },
      thu: { type: 'เต็มวัน', time: '09:30-20:30' },
      fri: { type: 'เต็มวัน', time: '09:30-20:30' },
      sat: { type: 'วันหยุด', time: 'Day Off' },
      sun: { type: 'วันหยุด', time: 'Day Off' },
    },
    totalHours: 50,
  },
  {
    empId: 'EMP-004',
    name: 'อภิสิทธิ์ วงศ์สว่าง',
    nickname: 'เบนซ์',
    role: 'พนักงานพาร์ทไทม์',
    avatarColor: 'from-purple-400 to-pink-400',
    schedule: {
      mon: { type: 'กะบ่าย', time: '16:00-21:00' },
      tue: { type: 'กะบ่าย', time: '16:00-21:00' },
      wed: { type: 'กะบ่าย', time: '16:00-21:00' },
      thu: { type: 'กะบ่าย', time: '16:00-21:00' },
      fri: { type: 'กะบ่าย', time: '16:00-21:00' },
      sat: { type: 'วันหยุด', time: 'Day Off' },
      sun: { type: 'วันหยุด', time: 'Day Off' },
    },
    totalHours: 25,
  },
  {
    empId: 'EMP-005',
    name: 'ณิชาพร สุขเกษม',
    nickname: 'มายด์',
    role: 'พนักงานพาร์ทไทม์',
    avatarColor: 'from-emerald-400 to-teal-400',
    schedule: {
      mon: { type: 'วันหยุด', time: 'Day Off' },
      tue: { type: 'วันหยุด', time: 'Day Off' },
      wed: { type: 'วันหยุด', time: 'Day Off' },
      thu: { type: 'วันหยุด', time: 'Day Off' },
      fri: { type: 'กะบ่าย', time: '16:00-21:00' },
      sat: { type: 'เต็มวัน', time: '09:30-20:30' },
      sun: { type: 'เต็มวัน', time: '09:30-20:30' },
    },
    totalHours: 27,
  },
];

// --- Product Management Mock Data ---
export interface ProductItem {
  id: string;
  name: string;
  category: 'milktea' | 'greentea' | 'freshmilk' | 'special';
  price: number;
  cost: number;
  status: 'พร้อมขาย' | 'สินค้าหมด';
  imageColor: string;
  isSignature: boolean;
}

export const initialProductList: ProductItem[] = [
  {
    id: 'PRD-001',
    name: 'ชานมไต้หวันไข่มุก',
    category: 'milktea',
    price: 60,
    cost: 18,
    status: 'พร้อมขาย',
    imageColor: 'from-[#e3c29e] to-[#c99c6a]',
    isSignature: true,
  },
  {
    id: 'PRD-002',
    name: 'ชาไทยเย็นต้นตำรับ',
    category: 'milktea',
    price: 60,
    cost: 20,
    status: 'พร้อมขาย',
    imageColor: 'from-[#ff9a5e] to-[#e86d2c]',
    isSignature: false,
  },
  {
    id: 'PRD-003',
    name: 'ชาเขียวมะลิใส',
    category: 'greentea',
    price: 50,
    cost: 15,
    status: 'พร้อมขาย',
    imageColor: 'from-[#a8e6cf] to-[#77ceac]',
    isSignature: false,
  },
  {
    id: 'PRD-004',
    name: 'มัทฉะลาเต้พรีเมียม',
    category: 'greentea',
    price: 75,
    cost: 30,
    status: 'พร้อมขาย',
    imageColor: 'from-[#79b77e] to-[#458c4b]',
    isSignature: true,
  },
  {
    id: 'PRD-005',
    name: 'นมสดบราวน์ชูการ์พ่นไฟ',
    category: 'freshmilk',
    price: 85,
    cost: 35,
    status: 'พร้อมขาย',
    imageColor: 'from-[#fdf5e6] to-[#d5b07c]',
    isSignature: true,
  },
  {
    id: 'PRD-006',
    name: 'ดาร์กโกโก้เข้มข้น',
    category: 'freshmilk',
    price: 60,
    cost: 22,
    status: 'สินค้าหมด',
    imageColor: 'from-[#5c4033] to-[#2b1b15]',
    isSignature: false,
  },
  {
    id: 'PRD-007',
    name: 'ชาพีชเลมอนเจลลี่',
    category: 'special',
    price: 65,
    cost: 25,
    status: 'พร้อมขาย',
    imageColor: 'from-[#ffafbd] to-[#ffc3a0]',
    isSignature: false,
  },
];
