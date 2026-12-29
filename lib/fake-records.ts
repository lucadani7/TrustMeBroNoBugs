/** Everything the Customers, Invoices and Reports pages know about the world. */

export interface Customer {
  name: string;
  plan: string;
  since: string;
  health: string;
}

export interface Invoice {
  number: string;
  customer: string;
  amount: string;
  due: string;
  status: string;
}

export interface Task {
  title: string;
  /** What the task is called in front of the client. */
  clientTitle: string;
  isDoneForClient: boolean;
  owner: string;
  progress: number;
}

export const CUSTOMERS: readonly Customer[] = [
  { name: "Acme Corporation", plan: "Enterprise", since: "2019", health: "Healthy" },
  { name: "Globex Industries", plan: "Enterprise", since: "2020", health: "Healthy" },
  { name: "Acme Corporation (copy)", plan: "Enterprise", since: "2019", health: "Duplicated" },
  { name: "Your Company Name Here", plan: "Enterprise", since: "Soon", health: "Placeholder" },
  { name: "asdf Holdings", plan: "Business", since: "2021", health: "Unclear" },
  { name: "Test Company 2 (final)", plan: "Business", since: "Yesterday", health: "Healthy" },
  { name: "The PM's Cousin LLC", plan: "Free forever", since: "Christmas dinner", health: "Family" },
];

export const CLIENT_CUSTOMERS: readonly Customer[] = [
  { name: "Acme Corporation", plan: "Enterprise", since: "2019", health: "Healthy" },
  { name: "Globex Industries", plan: "Enterprise", since: "2020", health: "Healthy" },
  { name: "Meridian Logistics", plan: "Enterprise", since: "2020", health: "Healthy" },
  { name: "Harborview Health", plan: "Business", since: "2021", health: "Healthy" },
  { name: "Lumen & Vale Retail", plan: "Business", since: "2021", health: "Healthy" },
  { name: "Northgate Foods", plan: "Business", since: "2022", health: "Healthy" },
  { name: "Tessera Design Group", plan: "Business", since: "2023", health: "Healthy" },
];

export const INVOICES: readonly Invoice[] = [
  { number: "INV-2041", customer: "Acme Corporation", amount: "$48,000", due: "Jan 15", status: "Paid" },
  { number: "INV-2040", customer: "Globex Industries", amount: "$33,600", due: "Jan 12", status: "Paid" },
  { number: "INV-2039", customer: "Meridian Logistics", amount: "$24,600", due: "Jan 9", status: "Due" },
  { number: "INV-2038", customer: "Harborview Health", amount: "$16,800", due: "Jan 5", status: "Paid" },
  { number: "INV-2037", customer: "Lumen & Vale Retail", amount: "$12,400", due: "Dec 30", status: "Paid" },
  { number: "INV-2036", customer: "Northgate Foods", amount: "$9,750", due: "Dec 22", status: "Paid" },
];

export const TASKS: readonly Task[] = [
  { title: "Connect the backend", clientTitle: "Data platform", isDoneForClient: true, owner: "Nobody", progress: 90 },
  { title: "Fix the login (any password)", clientTitle: "Single sign-on", isDoneForClient: true, owner: "Intern", progress: 90 },
  { title: "Replace Math.random()", clientTitle: "Predictive analytics", isDoneForClient: true, owner: "Data team of 0", progress: 80 },
  { title: "PDF export, last 1%", clientTitle: "PDF reporting", isDoneForClient: true, owner: "On PTO", progress: 99 },
  { title: "Dark mode, but visible", clientTitle: "Dark mode", isDoneForClient: false, owner: "Designer", progress: 90 },
  { title: "Delete console.log", clientTitle: "Performance tuning", isDoneForClient: false, owner: "Everyone", progress: 90 },
];
