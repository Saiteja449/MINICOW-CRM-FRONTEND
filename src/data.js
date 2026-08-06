export const users = [
  {
    id: "u1",
    name: "Alex Mercer",
    role: "Sales Manager",
    email: "alex@minicow.com",
    avatar: "AM",
  },
  {
    id: "u2",
    name: "Sarah Connor",
    role: "Sales Representative",
    email: "sarah@minicow.com",
    avatar: "SC",
  },
  {
    id: "u3",
    name: "David Miller",
    role: "Sales Representative",
    email: "david@minicow.com",
    avatar: "DM",
  },
  {
    id: "u4",
    name: "Emily Davis",
    role: "Sales Representative",
    email: "emily@minicow.com",
    avatar: "ED",
  },
];

export const services = [
  {
    id: "s1",
    name: "Miniature Cow Sales",
    code: "Miniature Cow Sales",
    active: true,
    color: "#84cc16",
  },
  {
    id: "s2",
    name: "General Enquiry",
    code: "General Enquiry",
    active: true,
    color: "#475569",
  },
];



// Empty Leads array for API integration
export const initialLeads = [];

export const initialFollowups = [];

export const initialActivities = [];

export const initialNotifications = [
  {
    id: "nt1",
    type: "followup_overdue",
    title: "Follow-up Overdue",
    message:
      "Walk Renewal follow-up with Steven Walker (Ruby) is overdue since 2026-05-24.",
    time: "2 hours ago",
    read: false,
  },
  {
    id: "nt2",
    type: "lead_inactive",
    title: "Inactive Lead Warning",
    message: "Lead Kenneth Perez has had no activity for over 6 days.",
    time: "4 hours ago",
    read: false,
  },
  {
    id: "nt3",
    type: "insurance_renewal",
    title: "Insurance Renewal Due",
    message: "Kenneth Perez's Siberian Husky (Bear) policy expires in 10 days.",
    time: "1 day ago",
    read: false,
  },
  {
    id: "nt4",
    type: "grooming_reminder",
    title: "Cow Delivery Reminder",
    message: "Robert Johnson (Rocky) tomorrow scheduled at 10:00 AM.",
    time: "1 day ago",
    read: true,
  },
  {
    id: "nt5",
    type: "walking_expiring",
    title: "Feed Subscription Expiring",
    message:
      "Steven Walker feed subscription expiring in 2 days.",
    time: "2 days ago",
    read: true,
  },
];

export const leadSources = [
  { name: "Meta", count: 12 },
  { name: "Whatsapp", count: 9 },
  { name: "Social Media", count: 6 },
  { name: "Email", count: 3 },
  { name: "Email", count: 2 },
];
