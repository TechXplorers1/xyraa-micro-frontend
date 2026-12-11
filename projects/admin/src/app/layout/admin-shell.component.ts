import { Component, signal, computed, inject, OnInit, OnDestroy } from "@angular/core";
import { Router, NavigationEnd, RouterLink, RouterLinkActive } from "@angular/router";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Subscription } from "rxjs";
import { filter } from "rxjs/operators";
import {
  AuthService,
  ProductService,
  OrdersService,
  JournalService,
  QuoteService,
  money,
  categoryLabel,
  OrderRecord,
  Product,
  JournalArticle,
  QuoteRequest,
} from "shared-ui";

export type AdminSection =
  | "overview"
  | "products"
  | "orders"
  | "categories"
  | "payments"
  | "promotions"
  | "reports"
  | "settings"
  | "customers"
  | "distributors"
  | "wholesale"
  | "pages"
  | "reviews"
  | "blog"
  | "distributor-applications"
  | "quote-requests"
  | "contact-inquiries"
  | "business-analytics"
  | "users"
  | "roles-permissions";

export interface NavItemConfig {
  id: AdminSection;
  label: string;
  badge?: string;
}

export interface NavGroupConfig {
  title: string;
  items: NavItemConfig[];
}

export interface AdminProduct extends Product {
  sku?: string;
  size?: string;
  stockCount?: number;
  salesCount?: number;
  images?: string[];
  brand?: string;
}

export interface DistributorApplication {
  id: string;
  company: string;
  applicant: string;
  email: string;
  phone: string;
  location: string;
  territory: string;
  category: string;
  monthlyVolume: string;
  submittedDate: string;
  status: "Pending" | "Approved" | "Rejected";
  cac: string;
  notes: string;
}

export interface ContactInquiry {
  id: string;
  customer: string;
  email: string;
  phone: string;
  subject: string;
  category: string;
  message: string;
  date: string;
  status: "New" | "In Progress" | "Resolved";
}

export interface AdminUserItem {
  id: string;
  name: string;
  email: string;
  role: string;
  lastLogin: string;
  status: "Active" | "Disabled";
}

export interface StorePageItem {
  id: string;
  title: string;
  slug: string;
  lastModified: string;
  sectionsCount: number;
  status: "Live" | "Draft";
}

export interface ReviewItem {
  id: string;
  customer: string;
  product: string;
  rating: number;
  date: string;
  comment: string;
  status: "Pending" | "Approved";
}

@Component({
  selector: "app-admin-shell",
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: "./admin-shell.component.html",
  styleUrl: "./admin-shell.component.css",
})
export class AdminShellComponent implements OnInit, OnDestroy {
  auth = inject(AuthService);
  productService = inject(ProductService);
  ordersService = inject(OrdersService);
  journalService = inject(JournalService);
  quoteService = inject(QuoteService);
  router = inject(Router);

  money = money;
  categoryLabel = categoryLabel;

  private navSub?: Subscription;

  // Global Admin State
  activeSection = signal<AdminSection>("overview");
  mobileSidebarOpen = signal<boolean>(false);
  notificationOpen = signal<boolean>(false);
  searchQuery = signal<string>("");
  adminToast = signal<string>("");

  // Navigation Groups matching Reference Image 1
  navGroups: NavGroupConfig[] = [
    {
      title: "OPERATIONS",
      items: [
        { id: "overview", label: "Dashboard Overview" },
        { id: "products", label: "Products" },
        { id: "categories", label: "Categories" },
        { id: "orders", label: "Orders" },
        { id: "payments", label: "Payments" },
        { id: "promotions", label: "Promotions" },
      ],
    },
    {
      title: "CONTENT MANAGEMENT",
      items: [
        { id: "pages", label: "Pages" },
        { id: "reviews", label: "Reviews" },
        { id: "blog", label: "Blog Posts" },
      ],
    },
    {
      title: "LEAD MANAGEMENT",
      items: [
        { id: "distributor-applications", label: "Distributor Applications" },
        { id: "quote-requests", label: "Quote Requests" },
        { id: "contact-inquiries", label: "Contact Inquiries" },
        { id: "business-analytics", label: "Business Analytics" },
        { id: "reports", label: "Reports" },
        { id: "customers", label: "Customers" },
        { id: "distributors", label: "Distributors" },
        { id: "wholesale", label: "Wholesale" },
      ],
    },
    {
      title: "USER MANAGEMENT",
      items: [
        { id: "users", label: "Admin Users" },
        { id: "roles-permissions", label: "Roles & Permissions" },
        { id: "settings", label: "Settings" },
      ],
    },
  ];

  // ==========================================
  // SECTION 1: OVERVIEW STATE (Image 1)
  // ==========================================
  overviewRecentOrders = signal([
    { id: "XY-2026-965918", customer: "Jane Doe", date: "14 Oct 2026", total: 9000, status: "Confirmed" },
    { id: "XY-2026-100001", customer: "Jane Doe", date: "01 Oct 2026", total: 18500, status: "Shipped" },
    { id: "XY-2026-100002", customer: "Michael Okafor", date: "30 Sept 2026", total: 24000, status: "Confirmed" },
    { id: "XY-2026-100003", customer: "Sarah Adeyemi", date: "29 Sept 2026", total: 12500, status: "Processing" },
    { id: "XY-2026-100004", customer: "David Chukwu", date: "28 Sept 2026", total: 31000, status: "Packed" },
  ]);

  overviewActivities = signal([
    { id: "act-1", title: "Order XY-2026-965918 marked as Confirmed", date: "14 Oct 2026", section: "orders" as AdminSection },
    { id: "act-2", title: "Order XY-2026-100001 confirmed", date: "01 Oct 2026", section: "orders" as AdminSection },
    { id: "act-3", title: "New customer account created", date: "30 Sept 2026", section: "users" as AdminSection },
    { id: "act-4", title: "Distributor application received", date: "29 Sept 2026", section: "distributor-applications" as AdminSection },
    { id: "act-5", title: "Quote request submitted", date: "29 Sept 2026", section: "quote-requests" as AdminSection },
    { id: "act-6", title: "XYRAA Personal Lubricant — Strawberry restocked (+50)", date: "28 Sept 2026", section: "products" as AdminSection },
    { id: "act-7", title: "Blog article published", date: "28 Sept 2026", section: "blog" as AdminSection },
    { id: "act-8", title: "Order XY-2026-100002 marked as Delivered", date: "27 Sept 2026", section: "orders" as AdminSection },
  ]);

  // ==========================================
  // SECTION 2: PRODUCTS STATE
  // ==========================================
  productsList = signal<AdminProduct[]>(
    this.productService.getAll().map((p: Product) => ({
      ...p,
      sku: `XYR-${p.slug.slice(0, 6).toUpperCase()}`,
      size: "100ml / Standard",
      stockCount: p.inStock ? 96 : 0,
      salesCount: (p.reviews || 20) * 4,
      brand: "XYRAA",
      images: [p.category === "lubricant" ? "assets/xyraa-lubricants.jpg" : p.category === "protection" ? "assets/xyraa-protection.jpg" : "assets/xyraa-wellness.jpg"],
    }))
  );

  productCategoryFilter = signal<string>("All");
  productSearch = signal<string>("");
  productCategories = [
    "All",
    "Condoms & Prophylactics",
    "Lubricants & Gels",
    "Sexual Wellness",
    "Feminine Care",
    "Bundles",
  ];
  selectedProduct = signal<AdminProduct | null>(null);
  isProductEditModalOpen = signal<boolean>(false);
  isProductViewModalOpen = signal<boolean>(false);
  editingProductForm: Partial<AdminProduct> = {};

  filteredProducts = computed(() => {
    const list = this.productsList();
    const cat = this.productCategoryFilter();
    const q = this.productSearch().toLowerCase().trim();

    return list.filter((p: AdminProduct) => {
      const matchCat =
        cat === "All" ||
        (cat === "Condoms & Prophylactics" && (p.category === "protection" || p.category === "condoms")) ||
        (cat === "Lubricants & Gels" && p.category === "lubricant") ||
        (cat === "Sexual Wellness" && (p.category === "wellness" || p.category === "desire")) ||
        (cat === "Feminine Care" && p.category === "women") ||
        (cat === "Bundles" && p.category === "bundles");

      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        (p.sku && p.sku.toLowerCase().includes(q)) ||
        p.slug.toLowerCase().includes(q);

      return matchCat && matchQ;
    });
  });

  // ==========================================
  // SECTION 3: CUSTOMER ORDERS STATE (Image 2)
  // ==========================================
  ordersStatusFilter = signal<string>("All");
  ordersSearch = signal<string>("");
  selectedOrder = signal<OrderRecord | null>(null);
  isOrderDispatchModalOpen = signal<boolean>(false);

  allOrdersList = computed(() => this.ordersService.orders());

  filteredOrders = computed(() => {
    const list = this.allOrdersList();
    const status = this.ordersStatusFilter();
    const q = this.ordersSearch().toLowerCase().trim();

    return list.filter((o: OrderRecord) => {
      const matchStatus = status === "All" || o.status === status;
      const matchQ =
        !q ||
        o.id.toLowerCase().includes(q) ||
        o.customer.toLowerCase().includes(q) ||
        o.location.toLowerCase().includes(q) ||
        (o.customerEmail && o.customerEmail.toLowerCase().includes(q));

      return matchStatus && matchQ;
    });
  });

  // ==========================================
  // SECTION 4: PAGES CMS STATE
  // ==========================================
  pagesSearch = signal<string>("");
  storePages = signal<StorePageItem[]>([
    { id: "page-1", title: "Home Page", slug: "/", lastModified: "29 Sept 2026", sectionsCount: 6, status: "Live" },
    { id: "page-2", title: "About Us", slug: "/about", lastModified: "25 Sept 2026", sectionsCount: 4, status: "Live" },
    { id: "page-3", title: "Shop Catalog", slug: "/shop", lastModified: "28 Sept 2026", sectionsCount: 5, status: "Live" },
    { id: "page-4", title: "Partner / Distributor", slug: "/partner", lastModified: "20 Sept 2026", sectionsCount: 4, status: "Live" },
    { id: "page-5", title: "The Journal", slug: "/journal", lastModified: "29 Sept 2026", sectionsCount: 3, status: "Live" },
    { id: "page-6", title: "Contact Us", slug: "/contact", lastModified: "22 Sept 2026", sectionsCount: 3, status: "Live" },
    { id: "page-7", title: "Request a Quote", slug: "/request-a-quote", lastModified: "18 Sept 2026", sectionsCount: 2, status: "Live" },
    { id: "page-8", title: "Privacy Policy", slug: "/privacy", lastModified: "15 Aug 2026", sectionsCount: 1, status: "Live" },
    { id: "page-9", title: "Terms of Service", slug: "/terms", lastModified: "15 Aug 2026", sectionsCount: 1, status: "Live" },
  ]);
  selectedPageForEdit = signal<StorePageItem | null>(null);

  filteredPages = computed(() => {
    const q = this.pagesSearch().toLowerCase().trim();
    return this.storePages().filter((p: StorePageItem) => !q || p.title.toLowerCase().includes(q) || p.slug.toLowerCase().includes(q));
  });

  // ==========================================
  // SECTION 5: REVIEWS STATE
  // ==========================================
  reviewsFilter = signal<string>("All");
  reviewsList = signal<ReviewItem[]>([
    { id: "rev-1", customer: "Chidinma O.", product: "Personal Lubricant — Original (100ml)", rating: 5, date: "12 Oct 2026", comment: "Exceptional texture and discreet delivery in Lagos within 4 hours. No sticky residue at all.", status: "Approved" },
    { id: "rev-2", customer: "Babatunde A.", product: "LongFire Latex Condoms (12pk)", rating: 5, date: "08 Oct 2026", comment: "Premium quality! The discreet unmarked packaging is 100% true to XYRAA's promise.", status: "Approved" },
    { id: "rev-3", customer: "Zainab M.", product: "Gentle Balancing Feminine Wash", rating: 4, date: "05 Oct 2026", comment: "Gentle, non-irritating botanical formula. Will definitely re-order.", status: "Approved" },
    { id: "rev-4", customer: "Emeka U.", product: "Personal Lubricant — Mojito (100ml)", rating: 5, date: "03 Oct 2026", comment: "Subtle flavour and very smooth glide. High quality standard.", status: "Pending" },
    { id: "rev-5", customer: "Ngozi E.", product: "Intimate Cleansing Wipes (30s)", rating: 5, date: "01 Oct 2026", comment: "Very handy for travel and completely discreet.", status: "Pending" },
  ]);

  filteredReviews = computed(() => {
    const f = this.reviewsFilter();
    return this.reviewsList().filter((r: ReviewItem) => f === "All" || r.status === f);
  });

  // ==========================================
  // SECTION 6: BLOG POSTS CMS STATE
  // ==========================================
  blogCategoryFilter = signal<string>("All");
  blogSearch = signal<string>("");
  isArticleModalOpen = signal<boolean>(false);
  editingArticle = signal<JournalArticle | null>(null);
  articleForm: Partial<JournalArticle> = {
    title: "",
    slug: "",
    category: "Intimate Wellness",
    readTime: 4,
    author: "Dr. Folake Adebisi",
    excerpt: "",
    content: "",
    status: "Published",
  };

  articlesList = signal<JournalArticle[]>(this.journalService.getAll());

  filteredArticles = computed(() => {
    const list = this.articlesList();
    const cat = this.blogCategoryFilter();
    const q = this.blogSearch().toLowerCase().trim();

    return list.filter((a: JournalArticle) => {
      const matchCat = cat === "All" || a.category === cat;
      const matchQ =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.slug.toLowerCase().includes(q) ||
        (a.author && a.author.toLowerCase().includes(q));
      return matchCat && matchQ;
    });
  });

  // ==========================================
  // SECTION 7: DISTRIBUTOR APPLICATIONS STATE
  // ==========================================
  partnerTab = signal<"distributors" | "wholesalers">("distributors");
  partnerStatusFilter = signal<string>("All");
  partnerSearch = signal<string>("");
  selectedApplication = signal<DistributorApplication | null>(null);

  distributorApplications = signal<DistributorApplication[]>([
    {
      id: "DA-2026-1000",
      company: "HealthPlus Pharmacy Chain",
      applicant: "Dr. Folake Adebisi",
      email: "procurement@healthplus.ng",
      phone: "+234 803 456 7890",
      location: "Lagos",
      territory: "Lagos & South-West (42 Branches)",
      category: "Retail Pharmacy Chain",
      monthlyVolume: "₦18,500,000",
      submittedDate: "28 Sept 2026",
      status: "Pending",
      cac: "RC-482910",
      notes: "Express interest in stocking complete XYRAA flavoured lubricants and premium thin condoms on prime counter displays across all Victoria Island, Ikoyi and Ikeja flagship branches.",
    },
    {
      id: "DA-2026-1001",
      company: "Alpha Medics & Luxury Spa",
      applicant: "Dr. Ibrahim Danjuma",
      email: "admin@alphamedics.com.ng",
      phone: "+234 812 901 2345",
      location: "Abuja",
      territory: "FCT Abuja & Maitama",
      category: "Luxury Spa & Wellness Clinic",
      monthlyVolume: "₦9,200,000",
      submittedDate: "20 Sept 2026",
      status: "Pending",
      cac: "RC-392817",
      notes: "Specializing in couples massage therapies and post-natal care. Requires co-branded display packaging and certified clinical compliance dossiers.",
    },
    {
      id: "DA-2026-1002",
      company: "MedCare Distribution Hub",
      applicant: "Tamuno Briggs",
      email: "t.briggs@medcarehub.ng",
      phone: "+234 705 678 1234",
      location: "Port Harcourt",
      territory: "Port Harcourt & Niger Delta",
      category: "Regional Wholesale Depot",
      monthlyVolume: "₦24,000,000",
      submittedDate: "12 Sept 2026",
      status: "Approved",
      cac: "RC-192843",
      notes: "Licensed pharmaceutical logistics fleet covering Rivers, Bayelsa, and Delta states with temperature-controlled transit and dedicated discreet delivery drivers.",
    },
    {
      id: "DA-2026-1003",
      company: "CarePoint Retailers Ltd",
      applicant: "Mrs. Ngozi Emenalo",
      email: "ngozi@carepointretail.com",
      phone: "+234 802 345 6789",
      location: "Ibadan",
      territory: "Ibadan & Oyo State",
      category: "Supermarket & Wellness Stores",
      monthlyVolume: "₦7,500,000",
      submittedDate: "02 Sept 2026",
      status: "Approved",
      cac: "RC-671294",
      notes: "Approved for regional distribution tier 2. First consignment dispatched via Lagos Central Hub.",
    },
    {
      id: "DA-2026-1004",
      company: "Apex Northern Pharmaceuticals",
      applicant: "Suleiman Bello",
      email: "s.bello@apexpharm.ng",
      phone: "+234 803 112 9988",
      location: "Kano",
      territory: "Kano & Kaduna State",
      category: "Pharmaceutical Distributor",
      monthlyVolume: "₦5,000,000",
      submittedDate: "16 Sept 2026",
      status: "Rejected",
      cac: "RC-310928",
      notes: "Territory exclusivity conflicts with current primary distribution agreements in the state.",
    },
    {
      id: "DA-2026-1005",
      company: "Privé Luxury Supply Concierge",
      applicant: "Ngozi Adeleke",
      email: "procurement@priveluxury.ng",
      phone: "+234 809 112 8844",
      location: "Abuja",
      territory: "FCT & Diplomatic Zone",
      category: "Hospitality & Boutique Bulk",
      monthlyVolume: "₦19,000,000",
      submittedDate: "22 Aug 2026",
      status: "Approved",
      cac: "RC-992140",
      notes: "VIP room mini-bars, luxury suites and high-end boutique hotels across Maitama and Central Abuja.",
    },
    {
      id: "DA-2026-1006",
      company: "Delta Commercial Merchants Ltd",
      applicant: "Chinedu Eke",
      email: "c.eke@deltamerchants.ng",
      phone: "+234 805 776 3321",
      location: "Port Harcourt",
      territory: "Rivers & Bayelsa",
      category: "Direct Wholesale Depots",
      monthlyVolume: "₦11,500,000",
      submittedDate: "11 Aug 2026",
      status: "Approved",
      cac: "RC-720193",
      notes: "Bulk redistribution to pharmaceutical and wellness retailers in Rivers, Bayelsa, and Delta states.",
    },
  ]);

  wholesalerApplications = signal<DistributorApplication[]>([
    {
      id: "WA-2026-2001",
      company: "Bright Star Ventures",
      applicant: "David Okonkwo",
      email: "brightstarventures@gmail.com",
      phone: "+234 802 334 1122",
      location: "Lagos",
      territory: "Ikeja & Greater Lagos",
      category: "Earbuds & Intimate Accessories",
      monthlyVolume: "₦16,500,000",
      submittedDate: "28 Sept 2026",
      status: "Pending",
      cac: "RC-552194",
      notes: "Major consumer distributor for 18 retail and wellness outlets across Ikeja, Victoria Island, and Surulere.",
    },
    {
      id: "WA-2026-2002",
      company: "Sunrise Distributions",
      applicant: "Ibrahim Musa",
      email: "sunrisedistributions@gmail.com",
      phone: "+234 703 889 0011",
      location: "Enugu",
      territory: "Enugu & South-East",
      category: "Adapters & Consumer Goods Wholesale",
      monthlyVolume: "₦22,000,000",
      submittedDate: "04 Sept 2026",
      status: "Approved",
      cac: "RC-449182",
      notes: "Authorized wholesale depot for Eastern region supermarkets, hotels, and luxury wellness stores.",
    },
    {
      id: "WA-2026-2003",
      company: "Kano Tech Traders",
      applicant: "Fatima Bello",
      email: "kanotechtraders@gmail.com",
      phone: "+234 813 445 6677",
      location: "Kano",
      territory: "Kano Commercial Center",
      category: "Car Chargers & Wellness Diagnostics",
      monthlyVolume: "₦8,200,000",
      submittedDate: "16 Sept 2026",
      status: "Rejected",
      cac: "RC-381920",
      notes: "Incomplete regulatory documentation and regional cold-storage verification audit.",
    },
  ]);

  currentPartnersList = computed(() => {
    return this.partnerTab() === "distributors"
      ? this.distributorApplications()
      : this.wholesalerApplications();
  });

  filteredPartnerApplications = computed(() => {
    const list = this.currentPartnersList();
    const st = this.partnerStatusFilter();
    const q = this.partnerSearch().toLowerCase().trim();

    return list.filter((a: DistributorApplication) => {
      const matchSt = st === "All" || a.status === st;
      const matchQ =
        !q ||
        a.company.toLowerCase().includes(q) ||
        a.applicant.toLowerCase().includes(q) ||
        a.location.toLowerCase().includes(q) ||
        a.id.toLowerCase().includes(q);

      return matchSt && matchQ;
    });
  });

  // ==========================================
  // SECTION 8: QUOTE REQUESTS STATE
  // ==========================================
  quoteFilter = signal<string>("All");
  quoteSearch = signal<string>("");
  selectedQuote = signal<QuoteRequest | null>(null);
  isQuoteModalOpen = signal<boolean>(false);
  quoteOfferPrice = signal<number>(3500);

  quotesList = signal<QuoteRequest[]>(this.quoteService.getQuotes());

  filteredQuotes = computed(() => {
    const list = this.quotesList();
    const st = this.quoteFilter();
    const q = this.quoteSearch().toLowerCase().trim();

    return list.filter((item: QuoteRequest) => {
      const matchSt = st === "All" || item.status === st;
      const matchQ =
        !q ||
        item.id.toLowerCase().includes(q) ||
        item.customer.toLowerCase().includes(q) ||
        (item.company && item.company.toLowerCase().includes(q)) ||
        (item.product && item.product.toLowerCase().includes(q));

      return matchSt && matchQ;
    });
  });

  // ==========================================
  // SECTION 9: CONTACT INQUIRIES STATE
  // ==========================================
  inquiryFilter = signal<string>("All");
  inquirySearch = signal<string>("");
  selectedInquiry = signal<ContactInquiry | null>(null);
  isReplyModalOpen = signal<boolean>(false);
  replyMessageText = signal<string>("");

  inquiriesList = signal<ContactInquiry[]>([
    {
      id: "INQ-2026-001",
      customer: "Emeka Nwosu",
      email: "emekanwosu@mail.com",
      phone: "+234 701 456 7890",
      subject: "Partnership enquiry",
      category: "Partnership",
      message: "Hello XYRAA team, I would like more information regarding this. Kindly get back to me with your corporate distributor partnership deck and terms.",
      date: "29 Sept 2026",
      status: "New",
    },
    {
      id: "INQ-2026-002",
      customer: "Fatima Bello",
      email: "fatimabello@mail.com",
      phone: "+234 802 123 9988",
      subject: "Bulk order question",
      category: "Wholesale Order",
      message: "Hello XYRAA team, I would like more information regarding this. Kindly get in touch regarding minimum order quantities for regional wholesale supply.",
      date: "27 Sept 2026",
      status: "In Progress",
    },
    {
      id: "INQ-2026-003",
      customer: "Tunde Balogun",
      email: "tundebalogun@mail.com",
      phone: "+234 803 444 5566",
      subject: "Product warranty & discreetness",
      category: "Warranty & Support",
      message: "Hello XYRAA team, please confirm if residential delivery in Ikeja comes in 100% plain tamper-proof parcels.",
      date: "25 Sept 2026",
      status: "Resolved",
    },
    {
      id: "INQ-2026-004",
      customer: "Grace Eze",
      email: "graceeze@mail.com",
      phone: "+234 814 555 1212",
      subject: "Delivery timeline to Port Harcourt",
      category: "Logistics",
      message: "Kindly get an estimated dispatch timeline for deliveries to Port Harcourt via your Niger Delta depot.",
      date: "23 Sept 2026",
      status: "New",
    },
    {
      id: "INQ-2026-005",
      customer: "Amina Mohammed",
      email: "aminamohammed@mail.com",
      phone: "+234 803 890 1234",
      subject: "Custom packaging inquiry",
      category: "Packaging",
      message: "Hello XYRAA team, can luxury hotel mini-bars order co-branded packaging with custom sleeves?",
      date: "18 Sept 2026",
      status: "New",
    },
  ]);

  filteredInquiries = computed(() => {
    const list = this.inquiriesList();
    const st = this.inquiryFilter();
    const q = this.inquirySearch().toLowerCase().trim();

    return list.filter((i: ContactInquiry) => {
      const matchSt = st === "All" || i.status === st;
      const matchQ =
        !q ||
        i.customer.toLowerCase().includes(q) ||
        i.email.toLowerCase().includes(q) ||
        i.subject.toLowerCase().includes(q) ||
        i.id.toLowerCase().includes(q);

      return matchSt && matchQ;
    });
  });

  // ==========================================
  // SECTION 10: BUSINESS ANALYTICS STATE
  // ==========================================
  analyticsRange = signal<string>("30d");

  // ==========================================
  // SECTION 11: ADMIN USERS STATE
  // ==========================================
  userRoleFilter = signal<string>("All roles");
  userSearch = signal<string>("");
  isUserModalOpen = signal<boolean>(false);
  editingUser = signal<AdminUserItem | null>(null);
  userForm: Partial<AdminUserItem> = {
    name: "",
    email: "",
    role: "Content Manager",
    status: "Active",
  };

  adminUsers = signal<AdminUserItem[]>([
    { id: "usr-1", name: "Alexander Crave", email: "alexander@xyraa.com", role: "Store Director", lastLogin: "Just now", status: "Active" },
    { id: "usr-2", name: "Nigson Administrator", email: "admin@nigson.com", role: "Super Admin", lastLogin: "29 Sept 2026", status: "Active" },
    { id: "usr-3", name: "Ada Christopher", email: "ada.content@nigson.com", role: "Content Manager", lastLogin: "28 Sept 2026", status: "Active" },
    { id: "usr-4", name: "Segun Alabi", email: "segun.sales@nigson.com", role: "Sales/Lead Manager", lastLogin: "27 Sept 2026", status: "Active" },
    { id: "usr-5", name: "Ruth Ejike", email: "ruth.blog@nigson.com", role: "Blog Manager", lastLogin: "10 Sept 2026", status: "Disabled" },
  ]);

  filteredAdminUsers = computed(() => {
    const list = this.adminUsers();
    const role = this.userRoleFilter();
    const q = this.userSearch().toLowerCase().trim();

    return list.filter((u: AdminUserItem) => {
      const matchRole = role === "All roles" || u.role === role;
      const matchQ =
        !q ||
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.role.toLowerCase().includes(q);

      return matchRole && matchQ;
    });
  });

  // ==========================================
  // SECTION 12: ROLES & PERMISSIONS STATE
  // ==========================================
  rolesList = signal([
    {
      id: "role-1",
      name: "Super Admin",
      assignedCount: 1,
      isSystem: true,
      permissions: [
        "Dashboard Overview",
        "Products",
        "Orders",
        "Pages",
        "Reviews",
        "Blog Posts",
        "Distributor Applications",
        "Quote Requests",
        "Contact Inquiries",
        "Business Analytics",
        "Admin Users",
        "Roles & Permissions",
      ],
    },
    {
      id: "role-2",
      name: "Store Director",
      assignedCount: 1,
      isSystem: false,
      permissions: [
        "Dashboard Overview",
        "Products",
        "Orders",
        "Pages",
        "Reviews",
        "Blog Posts",
        "Distributor Applications",
        "Quote Requests",
        "Contact Inquiries",
        "Business Analytics",
      ],
    },
    {
      id: "role-3",
      name: "Operations Manager",
      assignedCount: 2,
      isSystem: false,
      permissions: [
        "Dashboard Overview",
        "Products",
        "Orders",
        "Distributor Applications",
        "Quote Requests",
        "Business Analytics",
      ],
    },
    {
      id: "role-4",
      name: "Content Editor",
      assignedCount: 1,
      isSystem: false,
      permissions: ["Dashboard Overview", "Pages", "Reviews", "Blog Posts"],
    },
    {
      id: "role-5",
      name: "Support Agent",
      assignedCount: 3,
      isSystem: false,
      permissions: ["Dashboard Overview", "Orders", "Contact Inquiries", "Quote Requests"],
    },
  ]);

  selectedRoleIndex = signal<number>(0);
  activeRole = computed(() => this.rolesList()[this.selectedRoleIndex()]);

  // Lifecycle
  ngOnInit() {
    this.syncSectionFromUrl(this.router.url);

    this.navSub = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        this.syncSectionFromUrl(event.urlAfterRedirects || event.url);
      });
  }

  ngOnDestroy() {
    this.navSub?.unsubscribe();
  }

  private syncSectionFromUrl(url: string) {
    const cleanUrl = url.split("?")[0].split("#")[0];
    const segments = cleanUrl.split("/").filter(Boolean);

    if (segments.length >= 2 && segments[0] === "admin") {
      const sec = segments[1] as AdminSection;
      const validSections: AdminSection[] = [
        "overview",
        "products",
        "orders",
        "categories",
        "payments",
        "promotions",
        "reports",
        "settings",
        "customers",
        "distributors",
        "wholesale",
        "pages",
        "reviews",
        "blog",
        "distributor-applications",
        "quote-requests",
        "contact-inquiries",
        "business-analytics",
        "users",
        "roles-permissions",
      ];
      if (validSections.includes(sec)) {
        this.activeSection.set(sec);
        return;
      }
    }
    if (cleanUrl === "/admin" || cleanUrl === "/admin/") {
      this.activeSection.set("overview");
    }
  }

  // Navigation Click Handler
  handleNavClick(sectionId: AdminSection) {
    this.activeSection.set(sectionId);
    this.mobileSidebarOpen.set(false);
    this.router.navigate(["/admin", sectionId]);
  }

  showToast(msg: string) {
    this.adminToast.set(msg);
    setTimeout(() => {
      this.adminToast.set("");
    }, 3800);
  }

  // Topbar Search Handler
  handleSearch(e: Event) {
    e.preventDefault();
    const q = this.searchQuery().trim().toLowerCase();
    if (!q) return;

    if (q.includes("order")) {
      this.handleNavClick("orders");
      this.ordersSearch.set(q);
    } else if (q.includes("quote")) {
      this.handleNavClick("quote-requests");
      this.quoteSearch.set(q);
    } else if (q.includes("distributor") || q.includes("partner")) {
      this.handleNavClick("distributor-applications");
      this.partnerSearch.set(q);
    } else if (q.includes("inquiry") || q.includes("contact")) {
      this.handleNavClick("contact-inquiries");
      this.inquirySearch.set(q);
    } else if (q.includes("user") || q.includes("team")) {
      this.handleNavClick("users");
      this.userSearch.set(q);
    } else if (q.includes("blog") || q.includes("article") || q.includes("journal")) {
      this.handleNavClick("blog");
      this.blogSearch.set(q);
    } else if (q.includes("page")) {
      this.handleNavClick("pages");
      this.pagesSearch.set(q);
    } else if (q.includes("review")) {
      this.handleNavClick("reviews");
    } else if (q.includes("analytic") || q.includes("sale") || q.includes("report")) {
      this.handleNavClick("business-analytics");
    } else {
      this.handleNavClick("products");
      this.productSearch.set(q);
    }
  }

  logout() {
    this.auth.logout();
    this.router.navigate(["/login"]);
  }

  // Orders Actions
  openDispatchModal(o: OrderRecord) {
    this.selectedOrder.set(o);
    this.isOrderDispatchModalOpen.set(true);
  }

  updateOrderStatus(orderId: string, status: any) {
    this.ordersService.updateStatus(orderId, status);
    if (this.selectedOrder() && this.selectedOrder()!.id === orderId) {
      this.selectedOrder.set({ ...this.selectedOrder()!, status });
    }
    this.showToast(`Order ${orderId} status updated to ${status}.`);
  }

  // Products Actions
  openViewProductModal(p: AdminProduct) {
    this.selectedProduct.set(p);
    this.isProductViewModalOpen.set(true);
  }

  openEditProductModal(p?: AdminProduct) {
    if (p) {
      this.selectedProduct.set(p);
      this.editingProductForm = { ...p };
    } else {
      this.selectedProduct.set(null);
      this.editingProductForm = {
        name: "",
        slug: "",
        category: "lubricant",
        price: 4500,
        original: 5500,
        descriptor: "Premium intimate formulation",
        stockCount: 100,
        sku: `XYR-${Math.floor(1000 + Math.random() * 9000)}`,
        size: "100ml",
        inStock: true,
        brand: "XYRAA",
      };
    }
    this.isProductEditModalOpen.set(true);
  }

  saveProduct() {
    if (!this.editingProductForm.name) return;
    if (this.selectedProduct()) {
      const slug = this.selectedProduct()!.slug;
      this.productsList.update((list: AdminProduct[]) =>
        list.map((p: AdminProduct) => (p.slug === slug ? { ...p, ...this.editingProductForm } as AdminProduct : p))
      );
      this.showToast(`Product "${this.editingProductForm.name}" updated successfully.`);
    } else {
      const slug =
        this.editingProductForm.slug ||
        this.editingProductForm.name!.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const newProd: AdminProduct = {
        slug,
        name: this.editingProductForm.name!,
        descriptor: this.editingProductForm.descriptor || "Premium intimate formula",
        category: this.editingProductForm.category || "lubricant",
        price: Number(this.editingProductForm.price) || 5000,
        original: Number(this.editingProductForm.original) || 6000,
        inStock: this.editingProductForm.inStock ?? true,
        rating: 4.8,
        reviews: 1,
        sku: this.editingProductForm.sku || `XYR-${Date.now().toString().slice(-4)}`,
        size: this.editingProductForm.size || "100ml",
        stockCount: Number(this.editingProductForm.stockCount) || 50,
        salesCount: 0,
        brand: "XYRAA",
        images: ["assets/xyraa-lubricants.jpg"],
      };
      this.productsList.update((list: AdminProduct[]) => [newProd, ...list]);
      this.showToast(`New product "${newProd.name}" added to catalog.`);
    }
    this.isProductEditModalOpen.set(false);
  }

  deleteProduct(slug: string) {
    this.productsList.update((list: AdminProduct[]) => list.filter((p: AdminProduct) => p.slug !== slug));
    this.showToast(`Product removed from catalog.`);
  }

  // Reviews Actions
  approveReview(id: string) {
    this.reviewsList.update((list: ReviewItem[]) =>
      list.map((r: ReviewItem) => (r.id === id ? { ...r, status: "Approved" } : r))
    );
    this.showToast(`Review verified and approved.`);
  }

  deleteReview(id: string) {
    this.reviewsList.update((list: ReviewItem[]) => list.filter((r: ReviewItem) => r.id !== id));
    this.showToast(`Review removed.`);
  }

  // Blog Actions
  openArticleModal(art?: JournalArticle) {
    if (art) {
      this.editingArticle.set(art);
      this.articleForm = { ...art };
    } else {
      this.editingArticle.set(null);
      this.articleForm = {
        title: "",
        slug: "",
        category: "Intimate Wellness",
        readTime: 4,
        author: "Dr. Folake Adebisi",
        excerpt: "",
        content: "",
        status: "Published",
      };
    }
    this.isArticleModalOpen.set(true);
  }

  saveArticle() {
    if (!this.articleForm.title) return;
    if (this.editingArticle()) {
      const slug = this.editingArticle()!.slug;
      this.articlesList.update((list: JournalArticle[]) =>
        list.map((a: JournalArticle) => (a.slug === slug ? { ...a, ...this.articleForm } as JournalArticle : a))
      );
      this.showToast(`Article "${this.articleForm.title}" updated.`);
    } else {
      const slug =
        this.articleForm.slug ||
        this.articleForm.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const newArticle: JournalArticle = {
        slug,
        title: this.articleForm.title,
        excerpt: this.articleForm.excerpt || "",
        category: this.articleForm.category || "Intimate Wellness",
        author: this.articleForm.author || "Dr. Folake Adebisi",
        date: new Date().toISOString().split("T")[0],
        readTime: this.articleForm.readTime || 4,
        status: "Published",
      };
      this.articlesList.update((list: JournalArticle[]) => [newArticle, ...list]);
      this.showToast(`New article published to The Journal.`);
    }
    this.isArticleModalOpen.set(false);
  }

  deleteArticle(slug: string) {
    this.articlesList.update((list: JournalArticle[]) => list.filter((a: JournalArticle) => a.slug !== slug));
    this.showToast(`Article deleted.`);
  }

  // Distributor Applications Actions
  openApplicationModal(app: DistributorApplication) {
    this.selectedApplication.set(app);
  }

  approveApplication(app: DistributorApplication) {
    if (this.partnerTab() === "distributors") {
      this.distributorApplications.update((list: DistributorApplication[]) =>
        list.map((a: DistributorApplication) => (a.id === app.id ? { ...a, status: "Approved" } : a))
      );
    } else {
      this.wholesalerApplications.update((list: DistributorApplication[]) =>
        list.map((a: DistributorApplication) => (a.id === app.id ? { ...a, status: "Approved" } : a))
      );
    }
    if (this.selectedApplication() && this.selectedApplication()!.id === app.id) {
      this.selectedApplication.set({ ...app, status: "Approved" });
    }
    this.showToast(`Application for "${app.company}" Approved! Partnership package sent.`);
  }

  rejectApplication(app: DistributorApplication) {
    if (this.partnerTab() === "distributors") {
      this.distributorApplications.update((list: DistributorApplication[]) =>
        list.map((a: DistributorApplication) => (a.id === app.id ? { ...a, status: "Rejected" } : a))
      );
    } else {
      this.wholesalerApplications.update((list: DistributorApplication[]) =>
        list.map((a: DistributorApplication) => (a.id === app.id ? { ...a, status: "Rejected" } : a))
      );
    }
    if (this.selectedApplication() && this.selectedApplication()!.id === app.id) {
      this.selectedApplication.set({ ...app, status: "Rejected" });
    }
    this.showToast(`Application for "${app.company}" marked Rejected.`);
  }

  // Quote Requests Actions
  openQuoteModal(q: QuoteRequest) {
    this.selectedQuote.set(q);
    this.isQuoteModalOpen.set(true);
  }

  sendOfficialQuote() {
    if (!this.selectedQuote()) return;
    const id = this.selectedQuote()!.id;
    this.quotesList.update((list: QuoteRequest[]) =>
      list.map((q: QuoteRequest) => (q.id === id ? { ...q, status: "Quoted" } : q))
    );
    this.showToast(`Official B2B quote transmitted for ${this.selectedQuote()!.customer || this.selectedQuote()!.company}.`);
    this.isQuoteModalOpen.set(false);
  }

  // Contact Inquiries Actions
  openReplyModal(inq: ContactInquiry) {
    this.selectedInquiry.set(inq);
    this.replyMessageText.set(`Dear ${inq.customer},\n\nThank you for reaching out to XYRAA Nigeria. In response to your inquiry regarding ${inq.subject}...`);
    this.isReplyModalOpen.set(true);
  }

  sendInquiryReply() {
    if (!this.selectedInquiry()) return;
    this.inquiriesList.update((list: ContactInquiry[]) =>
      list.map((i: ContactInquiry) => (i.id === this.selectedInquiry()!.id ? { ...i, status: "Resolved" } : i))
    );
    this.showToast(`Reply sent to ${this.selectedInquiry()!.email} via Lagos Logistics Hub.`);
    this.isReplyModalOpen.set(false);
  }

  deleteInquiry(id: string) {
    this.inquiriesList.update((list: ContactInquiry[]) => list.filter((i: ContactInquiry) => i.id !== id));
    this.showToast(`Inquiry deleted.`);
  }

  // Admin Users Actions
  openUserModal(u?: AdminUserItem) {
    if (u) {
      this.editingUser.set(u);
      this.userForm = { ...u };
    } else {
      this.editingUser.set(null);
      this.userForm = {
        name: "",
        email: "",
        role: "Content Manager",
        status: "Active",
      };
    }
    this.isUserModalOpen.set(true);
  }

  saveUser() {
    if (!this.userForm.name || !this.userForm.email) return;
    if (this.editingUser()) {
      this.adminUsers.update((list: AdminUserItem[]) =>
        list.map((u: AdminUserItem) => (u.id === this.editingUser()!.id ? { ...u, ...this.userForm } as AdminUserItem : u))
      );
      this.showToast(`Team member ${this.userForm.name} updated.`);
    } else {
      const newUser: AdminUserItem = {
        id: `usr-${Date.now().toString().slice(-4)}`,
        name: this.userForm.name!,
        email: this.userForm.email!,
        role: this.userForm.role || "Content Manager",
        lastLogin: "Never",
        status: this.userForm.status as any || "Active",
      };
      this.adminUsers.update((list: AdminUserItem[]) => [newUser, ...list]);
      this.showToast(`New administrator ${newUser.name} added.`);
    }
    this.isUserModalOpen.set(false);
  }

  toggleUserStatus(id: string) {
    this.adminUsers.update((list: AdminUserItem[]) =>
      list.map((u: AdminUserItem) => (u.id === id ? { ...u, status: u.status === "Active" ? "Disabled" : "Active" } : u))
    );
    this.showToast(`User status updated.`);
  }

  deleteUser(id: string) {
    this.adminUsers.update((list: AdminUserItem[]) => list.filter((u: AdminUserItem) => u.id !== id));
    this.showToast(`User deleted.`);
  }

  // Roles & Permissions Actions
  togglePermission(sectionName: string) {
    const rIndex = this.selectedRoleIndex();
    const currentRole = this.rolesList()[rIndex];
    if (currentRole.isSystem) {
      this.showToast(`System Super Admin retains all portal permissions.`);
      return;
    }
    const hasPerm = currentRole.permissions.includes(sectionName);
    const updatedPerms = hasPerm
      ? currentRole.permissions.filter((p: string) => p !== sectionName)
      : [...currentRole.permissions, sectionName];

    this.rolesList.update((list) =>
      list.map((r, i) => (i === rIndex ? { ...r, permissions: updatedPerms } : r))
    );
  }

  saveRolePermissions() {
    this.showToast(`Permissions saved for role: ${this.activeRole().name}.`);
  }
}
