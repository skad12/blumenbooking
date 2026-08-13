import type {
  Achievement,
  AppNotification,
  Building,
  CompanySettings,
  DocumentItem,
  Expense,
  Floor,
  HousekeepingTask,
  InventoryItem,
  Invoice,
  LeaderboardEntry,
  Lease,
  MaintenanceTicket,
  ParkingSlot,
  Payment,
  ReferralAnalytics,
  ReferralCampaign,
  ReferralEntry,
  ReferralStats,
  ReportDefinition,
  Reservation,
  RewardItem,
  RoleDefinition,
  StaffMember,
  Unit,
  Visitor,
} from "@/types/domain";

export const mockLeases: Lease[] = [
  { id: "lse_1", tenantName: "Chioma Adeyemi", tenantId: "tnt_001", propertyName: "Harbor View Residences", unitLabel: "12B", startDate: "2024-03-01", endDate: "2026-02-28", monthlyRent: 2450, deposit: 4900, status: "active", renewalEligible: true, createdAt: "2024-02-20T10:00:00.000Z" },
  { id: "lse_2", tenantName: "Daniel Mensah", tenantId: "tnt_002", propertyName: "Cedar Court", unitLabel: "4A", startDate: "2025-01-15", endDate: "2026-01-14", monthlyRent: 1800, deposit: 3600, status: "expiring", renewalEligible: true, createdAt: "2025-01-02T10:00:00.000Z" },
  { id: "lse_3", tenantName: "Sarah Okeke", tenantId: "tnt_003", propertyName: "Skyline Annex", unitLabel: "8C", startDate: "2023-08-01", endDate: "2026-09-30", monthlyRent: 2100, deposit: 4200, status: "active", renewalEligible: false, createdAt: "2023-07-20T10:00:00.000Z" },
  { id: "lse_4", tenantName: "Omar Hassan", tenantId: "tnt_006", propertyName: "Palm Grove Estate", unitLabel: "9F", startDate: "2025-09-01", endDate: "2027-08-31", monthlyRent: 2300, deposit: 4600, status: "active", renewalEligible: true, createdAt: "2025-08-20T10:00:00.000Z" },
  { id: "lse_5", tenantName: "Ngozi Eze", tenantId: "tnt_005", propertyName: "Harbor View Residences", unitLabel: "3A", startDate: "2022-05-01", endDate: "2026-04-30", monthlyRent: 1950, deposit: 3900, status: "expired", renewalEligible: false, createdAt: "2022-04-10T10:00:00.000Z" },
  { id: "lse_6", tenantName: "James Whitaker", tenantId: "tnt_004", propertyName: "Palm Grove Estate", unitLabel: "2D", startDate: "2026-08-15", endDate: "2027-08-14", monthlyRent: 2000, deposit: 4000, status: "draft", renewalEligible: false, createdAt: "2026-07-25T10:00:00.000Z" },
];

export const mockMaintenance: MaintenanceTicket[] = [
  { id: "mnt_1", title: "Kitchen faucet leak", description: "Drip under sink", propertyName: "Harbor View Residences", unitLabel: "12B", priority: "medium", status: "in_progress", assigneeName: "Sam Rivera", requesterName: "Chioma Adeyemi", category: "Plumbing", createdAt: "2026-07-28T09:00:00.000Z", updatedAt: "2026-08-01T09:00:00.000Z" },
  { id: "mnt_2", title: "AC not cooling", description: "Warm air only", propertyName: "Skyline Annex", unitLabel: "8C", priority: "high", status: "open", assigneeName: null, requesterName: "Sarah Okeke", category: "HVAC", createdAt: "2026-08-02T16:00:00.000Z", updatedAt: "2026-08-02T16:00:00.000Z" },
  { id: "mnt_3", title: "Broken lobby light", description: "Flickering fixture", propertyName: "Cedar Court", unitLabel: "Lobby", priority: "low", status: "assigned", assigneeName: "Pat Cole", requesterName: "Front Desk", category: "Electrical", createdAt: "2026-08-03T08:00:00.000Z", updatedAt: "2026-08-03T10:00:00.000Z" },
  { id: "mnt_4", title: "Elevator noise", description: "Grinding on floor 4", propertyName: "Harbor View Residences", unitLabel: "Elevator A", priority: "urgent", status: "on_hold", assigneeName: "Vendor LiftCo", requesterName: "Security", category: "Mechanical", createdAt: "2026-08-04T07:00:00.000Z", updatedAt: "2026-08-05T07:00:00.000Z" },
  { id: "mnt_5", title: "Door lock jammed", description: "Cannot turn key", propertyName: "Palm Grove Estate", unitLabel: "9F", priority: "high", status: "resolved", assigneeName: "Sam Rivera", requesterName: "Omar Hassan", category: "Access", createdAt: "2026-07-20T11:00:00.000Z", updatedAt: "2026-07-21T15:00:00.000Z" },
  { id: "mnt_6", title: "Balcony railing paint", description: "Chipped paint", propertyName: "Cedar Court", unitLabel: "4A", priority: "low", status: "closed", assigneeName: "Pat Cole", requesterName: "Daniel Mensah", category: "Cosmetic", createdAt: "2026-06-10T11:00:00.000Z", updatedAt: "2026-06-18T11:00:00.000Z" },
];

export const mockPayments: Payment[] = [
  { id: "pay_1", tenantName: "Chioma Adeyemi", propertyName: "Harbor View Residences", unitLabel: "12B", amount: 2450, method: "Bank transfer", status: "paid", reference: "RCPT-77821", paidAt: "2026-07-01T10:00:00.000Z" },
  { id: "pay_2", tenantName: "Daniel Mensah", propertyName: "Cedar Court", unitLabel: "4A", amount: 1800, method: "Card", status: "paid", reference: "RCPT-77901", paidAt: "2026-07-03T10:00:00.000Z" },
  { id: "pay_3", tenantName: "Sarah Okeke", propertyName: "Skyline Annex", unitLabel: "8C", amount: 2100, method: "Card", status: "pending", reference: "RCPT-78011", paidAt: "2026-07-02T10:00:00.000Z" },
  { id: "pay_4", tenantName: "Omar Hassan", propertyName: "Palm Grove Estate", unitLabel: "9F", amount: 2300, method: "Bank transfer", status: "failed", reference: "RCPT-78110", paidAt: "2026-08-01T10:00:00.000Z" },
  { id: "pay_5", tenantName: "Omar Hassan", propertyName: "Palm Grove Estate", unitLabel: "9F", amount: 2300, method: "Bank transfer", status: "paid", reference: "RCPT-77890", paidAt: "2026-07-01T10:00:00.000Z" },
  { id: "pay_6", tenantName: "Chioma Adeyemi", propertyName: "Harbor View Residences", unitLabel: "12B", amount: 2450, method: "Card", status: "paid", reference: "RCPT-77102", paidAt: "2026-06-01T10:00:00.000Z" },
];

export const mockInvoices: Invoice[] = [
  { id: "inv_1", number: "INV-2026-081", tenantName: "Chioma Adeyemi", propertyName: "Harbor View Residences", amount: 2450, dueDate: "2026-08-05", status: "paid", issuedAt: "2026-08-01" },
  { id: "inv_2", number: "INV-2026-082", tenantName: "Daniel Mensah", propertyName: "Cedar Court", amount: 1800, dueDate: "2026-08-05", status: "sent", issuedAt: "2026-08-01" },
  { id: "inv_3", number: "INV-2026-083", tenantName: "Sarah Okeke", propertyName: "Skyline Annex", amount: 2100, dueDate: "2026-07-05", status: "overdue", issuedAt: "2026-07-01" },
  { id: "inv_4", number: "INV-2026-084", tenantName: "Omar Hassan", propertyName: "Palm Grove Estate", amount: 2300, dueDate: "2026-08-05", status: "sent", issuedAt: "2026-08-01" },
  { id: "inv_5", number: "INV-2026-085", tenantName: "James Whitaker", propertyName: "Palm Grove Estate", amount: 4000, dueDate: "2026-08-20", status: "draft", issuedAt: "2026-08-06" },
];

export const mockExpenses: Expense[] = [
  { id: "exp_1", category: "Utilities", vendor: "PowerCo", propertyName: "Harbor View Residences", amount: 12800, date: "2026-07-28", status: "paid", notes: "July electricity" },
  { id: "exp_2", category: "Maintenance", vendor: "LiftCo", propertyName: "Harbor View Residences", amount: 4500, date: "2026-08-04", status: "approved", notes: "Elevator service" },
  { id: "exp_3", category: "Cleaning", vendor: "Sparkle Pro", propertyName: "Cedar Court", amount: 2200, date: "2026-08-01", status: "pending", notes: null },
  { id: "exp_4", category: "Landscaping", vendor: "GreenScape", propertyName: "Palm Grove Estate", amount: 1800, date: "2026-07-15", status: "paid", notes: null },
  { id: "exp_5", category: "Security", vendor: "SecureWatch", propertyName: "Skyline Annex", amount: 3600, date: "2026-08-01", status: "approved", notes: "Monthly contract" },
];

export const mockBuildings: Building[] = [
  { id: "bld_1", name: "Tower A", propertyName: "Harbor View Residences", floors: 12, units: 48, occupiedUnits: 44, status: "active" },
  { id: "bld_2", name: "Tower B", propertyName: "Harbor View Residences", floors: 10, units: 40, occupiedUnits: 36, status: "active" },
  { id: "bld_3", name: "Main Block", propertyName: "Cedar Court", floors: 6, units: 36, occupiedUnits: 30, status: "active" },
  { id: "bld_4", name: "Annex", propertyName: "Skyline Annex", floors: 8, units: 48, occupiedUnits: 40, status: "maintenance" },
  { id: "bld_5", name: "Garden Wing", propertyName: "Palm Grove Estate", floors: 4, units: 32, occupiedUnits: 28, status: "active" },
];

export const mockFloors: Floor[] = [
  { id: "fl_1", label: "Floor 12", buildingName: "Tower A", propertyName: "Harbor View Residences", units: 4, occupiedUnits: 4 },
  { id: "fl_2", label: "Floor 4", buildingName: "Main Block", propertyName: "Cedar Court", units: 6, occupiedUnits: 5 },
  { id: "fl_3", label: "Floor 8", buildingName: "Annex", propertyName: "Skyline Annex", units: 6, occupiedUnits: 5 },
  { id: "fl_4", label: "Floor 2", buildingName: "Garden Wing", propertyName: "Palm Grove Estate", units: 8, occupiedUnits: 7 },
  { id: "fl_5", label: "Floor 1", buildingName: "Tower B", propertyName: "Harbor View Residences", units: 4, occupiedUnits: 3 },
];

export const mockUnits: Unit[] = [
  { id: "unt_1", label: "12B", buildingName: "Tower A", propertyName: "Harbor View Residences", floor: "12", bedrooms: 2, bathrooms: 2, sqft: 980, rent: 2450, status: "occupied", tenantName: "Chioma Adeyemi" },
  { id: "unt_2", label: "4A", buildingName: "Main Block", propertyName: "Cedar Court", floor: "4", bedrooms: 1, bathrooms: 1, sqft: 720, rent: 1800, status: "occupied", tenantName: "Daniel Mensah" },
  { id: "unt_3", label: "8C", buildingName: "Annex", propertyName: "Skyline Annex", floor: "8", bedrooms: 2, bathrooms: 2, sqft: 900, rent: 2100, status: "occupied", tenantName: "Sarah Okeke" },
  { id: "unt_4", label: "2D", buildingName: "Garden Wing", propertyName: "Palm Grove Estate", floor: "2", bedrooms: 2, bathrooms: 1, sqft: 850, rent: 2000, status: "reserved", tenantName: "James Whitaker" },
  { id: "unt_5", label: "5A", buildingName: "Tower B", propertyName: "Harbor View Residences", floor: "5", bedrooms: 3, bathrooms: 2, sqft: 1200, rent: 3100, status: "vacant", tenantName: null },
  { id: "unt_6", label: "3A", buildingName: "Tower A", propertyName: "Harbor View Residences", floor: "3", bedrooms: 2, bathrooms: 2, sqft: 960, rent: 1950, status: "maintenance", tenantName: null },
];

export const mockVisitors: Visitor[] = [
  { id: "vis_1", name: "Courier Express", hostName: "Chioma Adeyemi", unitLabel: "12B", propertyName: "Harbor View Residences", purpose: "Delivery", status: "checked_in", expectedAt: "2026-08-07T10:00:00.000Z", checkedInAt: "2026-08-07T10:12:00.000Z", checkedOutAt: null, passCode: "QR-8812" },
  { id: "vis_2", name: "Ada Nwosu", hostName: "Daniel Mensah", unitLabel: "4A", propertyName: "Cedar Court", purpose: "Guest", status: "expected", expectedAt: "2026-08-07T18:00:00.000Z", checkedInAt: null, checkedOutAt: null, passCode: "QR-9921" },
  { id: "vis_3", name: "TechFix Tech", hostName: "Sarah Okeke", unitLabel: "8C", propertyName: "Skyline Annex", purpose: "Service", status: "checked_out", expectedAt: "2026-08-06T09:00:00.000Z", checkedInAt: "2026-08-06T09:10:00.000Z", checkedOutAt: "2026-08-06T11:40:00.000Z", passCode: "QR-4410" },
  { id: "vis_4", name: "Unknown visitor", hostName: "Security", unitLabel: "Gate", propertyName: "Palm Grove Estate", purpose: "Unknown", status: "denied", expectedAt: "2026-08-05T20:00:00.000Z", checkedInAt: null, checkedOutAt: null, passCode: "QR-0000" },
  { id: "vis_5", name: "Dr. Bello", hostName: "Omar Hassan", unitLabel: "9F", propertyName: "Palm Grove Estate", purpose: "Guest", status: "expected", expectedAt: "2026-08-07T15:30:00.000Z", checkedInAt: null, checkedOutAt: null, passCode: "QR-7755" },
];

export const mockParking: ParkingSlot[] = [
  { id: "pk_1", label: "B-14", propertyName: "Harbor View Residences", type: "resident", status: "occupied", vehiclePlate: "LAG-482-KJA", subscriberName: "Chioma Adeyemi" },
  { id: "pk_2", label: "A-03", propertyName: "Skyline Annex", type: "resident", status: "occupied", vehiclePlate: "ABC-291-LG", subscriberName: "Sarah Okeke" },
  { id: "pk_3", label: "V-01", propertyName: "Cedar Court", type: "visitor", status: "available", vehiclePlate: null, subscriberName: null },
  { id: "pk_4", label: "C-22", propertyName: "Palm Grove Estate", type: "resident", status: "occupied", vehiclePlate: "KJA-110-XY", subscriberName: "Omar Hassan" },
  { id: "pk_5", label: "D-02", propertyName: "Harbor View Residences", type: "reserved", status: "blocked", vehiclePlate: null, subscriberName: null },
  { id: "pk_6", label: "V-04", propertyName: "Palm Grove Estate", type: "visitor", status: "available", vehiclePlate: null, subscriberName: null },
];

export const mockStaff: StaffMember[] = [
  { id: "stf_1", fullName: "Chris Park", email: "chris.park@blumenbooking.com", phone: "+1 555 0101", department: "Leasing", role: "Property Manager", status: "active", referralCode: "CP-8842", referralPoints: 1850, joinDate: "2023-02-01" },
  { id: "stf_2", fullName: "Sam Rivera", email: "sam.rivera@blumenbooking.com", phone: "+1 555 0102", department: "Maintenance", role: "Maintenance Officer", status: "active", referralCode: "SR-2291", referralPoints: 640, joinDate: "2022-06-15" },
  { id: "stf_3", fullName: "Jordan Lee", email: "jordan.lee@blumenbooking.com", phone: "+1 555 0103", department: "Finance", role: "Accountant", status: "active", referralCode: "JL-4410", referralPoints: 920, joinDate: "2024-01-08" },
  { id: "stf_4", fullName: "Maya Chen", email: "maya.chen@blumenbooking.com", phone: "+1 555 0104", department: "Front Desk", role: "Front Desk Staff", status: "on_leave", referralCode: "MC-1102", referralPoints: 410, joinDate: "2025-03-12" },
  { id: "stf_5", fullName: "Pat Cole", email: "pat.cole@blumenbooking.com", phone: "+1 555 0105", department: "Housekeeping", role: "Housekeeping Staff", status: "active", referralCode: "PC-7781", referralPoints: 280, joinDate: "2024-09-01" },
  { id: "stf_6", fullName: "Amina Okoro", email: "admin@blumenbooking.com", phone: "+1 555 0142", department: "Management", role: "Company Admin", status: "active", referralCode: "AO-1001", referralPoints: 2400, joinDate: "2021-11-01" },
];

export const mockDocuments: DocumentItem[] = [
  { id: "doc_1", name: "Lease-12B.pdf", category: "lease", ownerName: "Chioma Adeyemi", propertyName: "Harbor View Residences", uploadedAt: "2024-02-28T14:00:00.000Z", sizeKb: 1100, version: 2 },
  { id: "doc_2", name: "National-ID.pdf", category: "id", ownerName: "Chioma Adeyemi", propertyName: "Harbor View Residences", uploadedAt: "2024-02-20T10:00:00.000Z", sizeKb: 420, version: 1 },
  { id: "doc_3", name: "July-Receipt.pdf", category: "receipt", ownerName: "Daniel Mensah", propertyName: "Cedar Court", uploadedAt: "2026-07-03T10:00:00.000Z", sizeKb: 180, version: 1 },
  { id: "doc_4", name: "INV-2026-083.pdf", category: "invoice", ownerName: "Sarah Okeke", propertyName: "Skyline Annex", uploadedAt: "2026-07-01T10:00:00.000Z", sizeKb: 210, version: 1 },
  { id: "doc_5", name: "Move-out-inspection.pdf", category: "inspection", ownerName: "Ngozi Eze", propertyName: "Harbor View Residences", uploadedAt: "2026-04-30T15:00:00.000Z", sizeKb: 890, version: 1 },
];

export const mockNotifications: AppNotification[] = [
  { id: "ntf_1", title: "Lease expiring soon", body: "Daniel Mensah lease ends Jan 2026", type: "warning", read: false, createdAt: "2026-08-06T09:00:00.000Z", href: "/leases" },
  { id: "ntf_2", title: "Payment failed", body: "Omar Hassan August rent failed", type: "danger", read: false, createdAt: "2026-08-01T11:00:00.000Z", href: "/payments" },
  { id: "ntf_3", title: "Referral paid", body: "Chris Park earned 250 points", type: "success", read: true, createdAt: "2026-07-29T08:00:00.000Z", href: "/referrals" },
  { id: "ntf_4", title: "Visitor expected", body: "Ada Nwosu arriving at Cedar Court", type: "info", read: false, createdAt: "2026-08-07T08:00:00.000Z", href: "/visitors" },
  { id: "ntf_5", title: "Work order assigned", body: "Lobby light assigned to Pat Cole", type: "info", read: true, createdAt: "2026-08-03T10:00:00.000Z", href: "/maintenance" },
];

export const mockReservations: Reservation[] = [
  { id: "rsv_1", applicantName: "Ifeoma Banks", email: "ifeoma@email.com", propertyName: "Harbor View Residences", unitLabel: "5A", status: "reviewing", moveInDate: "2026-09-01", createdAt: "2026-08-01T10:00:00.000Z" },
  { id: "rsv_2", applicantName: "Kwame Boateng", email: "kwame@email.com", propertyName: "Cedar Court", unitLabel: "6B", status: "new", moveInDate: "2026-09-15", createdAt: "2026-08-05T10:00:00.000Z" },
  { id: "rsv_3", applicantName: "James Whitaker", email: "j.whitaker@email.com", propertyName: "Palm Grove Estate", unitLabel: "2D", status: "approved", moveInDate: "2026-08-15", createdAt: "2026-07-20T10:00:00.000Z" },
  { id: "rsv_4", applicantName: "Rita Gomez", email: "rita@email.com", propertyName: "Skyline Annex", unitLabel: "1C", status: "rejected", moveInDate: "2026-08-20", createdAt: "2026-07-18T10:00:00.000Z" },
  { id: "rsv_5", applicantName: "Leo Martins", email: "leo@email.com", propertyName: "Palm Grove Estate", unitLabel: "7A", status: "converted", moveInDate: "2026-07-01", createdAt: "2026-06-01T10:00:00.000Z" },
];

export const mockHousekeeping: HousekeepingTask[] = [
  { id: "hk_1", unitLabel: "5A", propertyName: "Harbor View Residences", type: "turnover", assigneeName: "Pat Cole", status: "scheduled", scheduledFor: "2026-08-08" },
  { id: "hk_2", unitLabel: "3A", propertyName: "Harbor View Residences", type: "deep_clean", assigneeName: "Pat Cole", status: "in_progress", scheduledFor: "2026-08-07" },
  { id: "hk_3", unitLabel: "Lobby", propertyName: "Cedar Court", type: "routine", assigneeName: "Maya Chen", status: "done", scheduledFor: "2026-08-06" },
  { id: "hk_4", unitLabel: "8C", propertyName: "Skyline Annex", type: "inspection", assigneeName: "Sam Rivera", status: "blocked", scheduledFor: "2026-08-07" },
  { id: "hk_5", unitLabel: "2D", propertyName: "Palm Grove Estate", type: "turnover", assigneeName: "Pat Cole", status: "scheduled", scheduledFor: "2026-08-14" },
];

export const mockInventory: InventoryItem[] = [
  { id: "invt_1", name: "All-purpose cleaner", category: "cleaning", sku: "CLN-01", quantity: 42, reorderLevel: 20, location: "Store A", status: "in_stock" },
  { id: "invt_2", name: "HVAC filters", category: "maintenance", sku: "MNT-14", quantity: 8, reorderLevel: 12, location: "Store B", status: "low" },
  { id: "invt_3", name: "Light bulbs LED", category: "maintenance", sku: "MNT-02", quantity: 0, reorderLevel: 24, location: "Store B", status: "out" },
  { id: "invt_4", name: "Gym towels", category: "amenity", sku: "AMN-07", quantity: 60, reorderLevel: 30, location: "Gym", status: "in_stock" },
  { id: "invt_5", name: "Printer paper", category: "office", sku: "OFF-01", quantity: 10, reorderLevel: 15, location: "Office", status: "low" },
];

export const mockReferralStats: ReferralStats = {
  referralCode: "AO-1001",
  referralLink: "https://blumen.app/r/AO-1001",
  totalReferrals: 48,
  successfulReferrals: 31,
  referralRevenue: 186500,
  rewardPoints: 2400,
  redeemedPoints: 800,
  leaderboardPosition: 1,
  rank: "diamond",
  conversionRate: 0.646,
};

export const mockReferralEntries: ReferralEntry[] = [
  { id: "ref_1", staffName: "Chris Park", category: "new_tenant", prospectName: "Ifeoma Banks", status: "qualified", points: 0, revenue: 0, createdAt: "2026-08-01T10:00:00.000Z", paidAt: null },
  { id: "ref_2", staffName: "Amina Okoro", category: "apartment_rental", prospectName: "Leo Martins", status: "paid", points: 250, revenue: 12000, createdAt: "2026-07-10T10:00:00.000Z", paidAt: "2026-07-20T10:00:00.000Z" },
  { id: "ref_3", staffName: "Jordan Lee", category: "parking_subscription", prospectName: "Fleet Corp", status: "paid", points: 80, revenue: 2400, createdAt: "2026-07-15T10:00:00.000Z", paidAt: "2026-07-22T10:00:00.000Z" },
  { id: "ref_4", staffName: "Chris Park", category: "corporate_client", prospectName: "Nexa Ltd", status: "pending", points: 0, revenue: 0, createdAt: "2026-08-04T10:00:00.000Z", paidAt: null },
  { id: "ref_5", staffName: "Maya Chen", category: "cleaning_service", prospectName: "Sparkle Pro upsell", status: "rejected", points: 0, revenue: 0, createdAt: "2026-07-01T10:00:00.000Z", paidAt: null },
  { id: "ref_6", staffName: "Sam Rivera", category: "maintenance_service", prospectName: "LiftCo annual", status: "paid", points: 120, revenue: 4500, createdAt: "2026-06-18T10:00:00.000Z", paidAt: "2026-07-01T10:00:00.000Z" },
];

export const mockLeaderboard: LeaderboardEntry[] = [
  { rank: 1, staffId: "stf_6", staffName: "Amina Okoro", department: "Management", referrals: 31, points: 2400, revenue: 96000, badge: "Top Referrer" },
  { rank: 2, staffId: "stf_1", staffName: "Chris Park", department: "Leasing", referrals: 22, points: 1850, revenue: 72000, badge: "Sales Champion" },
  { rank: 3, staffId: "stf_3", staffName: "Jordan Lee", department: "Finance", referrals: 14, points: 920, revenue: 28000, badge: null },
  { rank: 4, staffId: "stf_2", staffName: "Sam Rivera", department: "Maintenance", referrals: 9, points: 640, revenue: 14500, badge: "Property Expert" },
  { rank: 5, staffId: "stf_4", staffName: "Maya Chen", department: "Front Desk", referrals: 6, points: 410, revenue: 8200, badge: null },
  { rank: 6, staffId: "stf_5", staffName: "Pat Cole", department: "Housekeeping", referrals: 4, points: 280, revenue: 5100, badge: null },
];

export const mockRewards: RewardItem[] = [
  { id: "rwd_1", name: "Cash Bonus $100", description: "Direct cash payout", type: "cash_bonus", pointsCost: 500, stock: 20, active: true },
  { id: "rwd_2", name: "$50 Gift Card", description: "Retail gift card", type: "gift_card", pointsCost: 300, stock: 40, active: true },
  { id: "rwd_3", name: "1 Month Rent Discount", description: "Staff housing discount", type: "apartment_discount", pointsCost: 1200, stock: 5, active: true },
  { id: "rwd_4", name: "Recognition Award", description: "Company-wide shoutout", type: "recognition", pointsCost: 150, stock: 99, active: true },
  { id: "rwd_5", name: "Extra Leave Day", description: "One paid leave day", type: "extra_leave", pointsCost: 400, stock: 15, active: true },
  { id: "rwd_6", name: "Bonus Commission", description: "1% extra on next deal", type: "bonus_commission", pointsCost: 800, stock: 10, active: true },
];

export const mockCampaigns: ReferralCampaign[] = [
  { id: "cmp_1", name: "Summer Lease Push", multiplier: 1.5, startsAt: "2026-06-01", endsAt: "2026-08-31", categories: ["apartment_rental", "new_tenant"], status: "active" },
  { id: "cmp_2", name: "Parking Drive", multiplier: 2, startsAt: "2026-07-01", endsAt: "2026-07-31", categories: ["parking_subscription"], status: "ended" },
  { id: "cmp_3", name: "Corporate Q4", multiplier: 1.25, startsAt: "2026-10-01", endsAt: "2026-12-31", categories: ["corporate_client", "property_owner"], status: "draft" },
];

export const mockAchievements: Achievement[] = [
  { id: "ach_1", name: "Top Referrer", description: "#1 on monthly leaderboard", badge: "top_referrer", earned: true, earnedAt: "2026-07-31T10:00:00.000Z" },
  { id: "ach_2", name: "Sales Champion", description: "10 paid referrals in a quarter", badge: "sales_champion", earned: true, earnedAt: "2026-06-30T10:00:00.000Z" },
  { id: "ach_3", name: "Property Expert", description: "Refer across 3 properties", badge: "property_expert", earned: false, earnedAt: null },
  { id: "ach_4", name: "Referral Master", description: "Reach Diamond rank", badge: "referral_master", earned: true, earnedAt: "2026-05-01T10:00:00.000Z" },
  { id: "ach_5", name: "Outstanding Employee", description: "Manager nomination", badge: "outstanding_employee", earned: false, earnedAt: null },
];

export const mockReferralAnalytics: ReferralAnalytics = {
  growth: [
    { month: "Mar", referrals: 6, revenue: 18000 },
    { month: "Apr", referrals: 8, revenue: 24000 },
    { month: "May", referrals: 10, revenue: 31000 },
    { month: "Jun", referrals: 12, revenue: 36000 },
    { month: "Jul", referrals: 14, revenue: 42000 },
    { month: "Aug", referrals: 9, revenue: 27500 },
  ],
  pointsEarned: 2400,
  conversionRate: 0.646,
  monthlyPerformance: [
    { label: "New Tenant", value: 12 },
    { label: "Apartment Rental", value: 9 },
    { label: "Parking", value: 5 },
    { label: "Corporate", value: 3 },
    { label: "Services", value: 2 },
  ],
};

export const mockReports: ReportDefinition[] = [
  { id: "rpt_1", name: "Occupancy Report", description: "Occupied vs vacant by property", category: "occupancy", formats: ["csv", "excel", "pdf", "print"], lastGeneratedAt: "2026-08-01T10:00:00.000Z" },
  { id: "rpt_2", name: "Revenue Report", description: "Monthly revenue and expenses", category: "revenue", formats: ["csv", "excel", "pdf"], lastGeneratedAt: "2026-08-01T10:00:00.000Z" },
  { id: "rpt_3", name: "Rent Collection", description: "Collected vs outstanding rent", category: "rent_collection", formats: ["csv", "excel", "pdf", "print"], lastGeneratedAt: "2026-08-05T10:00:00.000Z" },
  { id: "rpt_4", name: "Vacant Units", description: "Open inventory and days vacant", category: "vacant_units", formats: ["csv", "excel", "pdf"], lastGeneratedAt: null },
  { id: "rpt_5", name: "Maintenance Report", description: "Tickets by priority and SLA", category: "maintenance", formats: ["csv", "pdf"], lastGeneratedAt: "2026-08-03T10:00:00.000Z" },
  { id: "rpt_6", name: "Tenant Report", description: "Tenant roster and status", category: "tenants", formats: ["csv", "excel", "pdf"], lastGeneratedAt: null },
  { id: "rpt_7", name: "Financial Summary", description: "P&L style property finance", category: "financial", formats: ["excel", "pdf"], lastGeneratedAt: "2026-07-31T10:00:00.000Z" },
  { id: "rpt_8", name: "Referral Report", description: "Staff referral performance", category: "referrals", formats: ["csv", "excel", "pdf"], lastGeneratedAt: "2026-08-01T10:00:00.000Z" },
  { id: "rpt_9", name: "Staff Performance", description: "Attendance and KPIs", category: "staff", formats: ["csv", "excel", "pdf"], lastGeneratedAt: null },
];

export const mockRoles: RoleDefinition[] = [
  { id: "role_1", name: "Super Admin", description: "Full platform access", usersCount: 2, permissionsCount: 40 },
  { id: "role_2", name: "Company Admin", description: "Company workspace admin", usersCount: 4, permissionsCount: 38 },
  { id: "role_3", name: "Property Manager", description: "Day-to-day property ops", usersCount: 8, permissionsCount: 28 },
  { id: "role_4", name: "Accountant", description: "Finance and reporting", usersCount: 3, permissionsCount: 14 },
  { id: "role_5", name: "Maintenance Officer", description: "Work orders and inventory", usersCount: 6, permissionsCount: 10 },
  { id: "role_6", name: "Front Desk Staff", description: "Visitors and reservations", usersCount: 5, permissionsCount: 12 },
];

export const mockCompanySettings: CompanySettings = {
  companyName: "Blumen Residences",
  legalName: "Blumen Booking Ltd",
  email: "ops@blumenbooking.com",
  phone: "+1 (555) 014-2200",
  address: "120 Marina Boulevard, Lagos",
  timezone: "Africa/Lagos",
  currency: "USD",
  fiscalYearStart: "January",
};
