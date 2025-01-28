export interface Grievance {
  id: string
  subject: string
  status: 'Open' | 'In Progress' | 'Resolved'
  date: string
}

export interface Service {
  id: string
  name: string
  status: 'Pending' | 'Processing' | 'Approved'
  date: string
}

export interface Payment {
  id: string
  purpose: string
  amount: string
  date: string
  status: 'Paid' | 'Pending' | 'Failed'
} 