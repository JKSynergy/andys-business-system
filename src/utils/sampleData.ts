import { DailyFeedEntry, Project, Client, Staff, Equipment } from '../types';

// Sample Daily Feed Entries - Real November 2025 Data
export const sampleDailyFeedEntries: Omit<DailyFeedEntry, 'id' | 'createdAt'>[] = [
  {
    date: new Date('2025-11-01'),
    agency: 'Davile',
    projectName: 'Introduction/maseka',
    amount: 1500000,
    paymentType: 'cash',
    balance: 0,
    expenditure: 300000,
    takeHome: 1200000,
    notes: 'Introduction video project',
    createdBy: '1'
  },
  {
    date: new Date('2025-11-01'),
    agency: 'Davile',
    projectName: 'Introduction/mbale Bukelele',
    amount: 1400000,
    paymentType: 'cash',
    balance: 0,
    expenditure: 1100000,
    takeHome: 300000,
    notes: 'Bukelele introduction project',
    createdBy: '1'
  },
  {
    date: new Date('2025-11-01'),
    agency: 'Davile',
    projectName: 'Introduction/nsambya',
    amount: 1400000,
    paymentType: 'cash',
    balance: 0,
    expenditure: 800000,
    takeHome: 600000,
    notes: 'Nsambya introduction video',
    createdBy: '1'
  },
  {
    date: new Date('2025-11-04'),
    agency: 'Fenon',
    projectName: 'Press conference',
    amount: 200000,
    paymentType: 'credit',
    balance: 0,
    expenditure: 0,
    takeHome: 200000,
    notes: 'Press conference coverage',
    createdBy: '1'
  },
  {
    date: new Date('2025-11-04'),
    agency: 'Jose Romantic',
    projectName: 'ABI Conference',
    amount: 750000,
    paymentType: 'cash',
    balance: 500000,
    expenditure: 250000,
    takeHome: 500000,
    notes: 'ABI Conference video coverage',
    createdBy: '1'
  },
  {
    date: new Date('2025-11-05'),
    agency: 'Jose romantick',
    projectName: 'Total Editing',
    amount: 200000,
    paymentType: 'credit',
    balance: 0,
    expenditure: 0,
    takeHome: 200000,
    notes: 'Video editing services',
    createdBy: '1'
  },
  {
    date: new Date('2025-11-06'),
    agency: 'Moxsag Videos (day 1)',
    projectName: 'Farm Videos',
    amount: 1000000,
    paymentType: 'cash',
    balance: 600000,
    expenditure: 350000,
    takeHome: 650000,
    notes: 'Farm video documentation - Day 1',
    createdBy: '1'
  },
  {
    date: new Date('2025-11-07'),
    agency: 'Davy',
    projectName: 'Conference',
    amount: 1000000,
    paymentType: 'cash',
    balance: 0,
    expenditure: 0,
    takeHome: 1000000,
    notes: 'Conference video coverage',
    createdBy: '1'
  },
  {
    date: new Date('2025-11-08'),
    agency: 'Davy',
    projectName: 'Conference',
    amount: 0,
    paymentType: 'cash',
    balance: 0,
    expenditure: 0,
    takeHome: 1000000,
    notes: 'Conference continuation',
    createdBy: '1'
  },
  {
    date: new Date('2025-11-09'),
    agency: 'Moxsag Videos (day 2)',
    projectName: 'Farm Videos',
    amount: 0,
    paymentType: 'cash',
    balance: 0,
    expenditure: 50000,
    takeHome: 600000,
    notes: 'Farm video documentation - Day 2',
    createdBy: '1'
  },
  {
    date: new Date('2025-11-10'),
    agency: 'Wakati',
    projectName: 'Nic',
    amount: 300000,
    paymentType: 'cash',
    balance: 0,
    expenditure: 0,
    takeHome: 300000,
    notes: 'Nic project video',
    createdBy: '1'
  },
  {
    date: new Date('2025-11-11'),
    agency: 'Jose Romantick',
    projectName: 'Total',
    amount: 550000,
    paymentType: 'credit',
    balance: 0,
    expenditure: 0,
    takeHome: 550000,
    notes: 'Total project completion',
    createdBy: '1'
  },
  {
    date: new Date('2025-11-13'),
    agency: 'Fenon',
    projectName: 'Knight Frank',
    amount: 200000,
    paymentType: 'cash',
    balance: 0,
    expenditure: 0,
    takeHome: 200000,
    notes: 'Knight Frank promotional video',
    createdBy: '1'
  },
  {
    date: new Date('2025-11-13'),
    agency: 'Jose Romantick',
    projectName: 'Total/equipment',
    amount: 40000,
    paymentType: 'credit',
    balance: 0,
    expenditure: 0,
    takeHome: 40000,
    notes: 'Equipment rental for Total project',
    createdBy: '1'
  }
];

// Sample Projects - Based on Real Execution Statements
export const sampleProjects: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>[] = [
  {
    name: 'Lydia & Brian Kuhinjira Reel',
    clientId: 'client1',
    status: 'completed',
    startDate: new Date('2025-10-02'),
    expectedEndDate: new Date('2025-10-05'),
    actualEndDate: new Date('2025-10-05'),
    totalAmount: 1400000,
    paidAmount: 1400000,
    creditAmount: 0,
    description: 'Wedding reel with camera, sound, editing, and transport',
    teamMembers: ['staff1', 'staff2'],
    equipment: ['eq1', 'eq2', 'eq3'],
    dailyFeedEntries: [],
    deliverables: [
      {
        id: 'del1',
        type: 'short_video',
        title: 'Wedding Reel',
        status: 'completed',
        completedDate: new Date('2025-10-05')
      },
      {
        id: 'del2',
        type: 'full_video',
        title: 'Full Wedding Video',
        status: 'completed',
        completedDate: new Date('2025-10-05')
      }
    ],
    files: []
  },
  {
    name: 'Asia Kukyala',
    clientId: 'client2',
    status: 'completed',
    startDate: new Date('2025-10-02'),
    expectedEndDate: new Date('2025-10-05'),
    actualEndDate: new Date('2025-10-05'),
    totalAmount: 1000000,
    paidAmount: 1000000,
    creditAmount: 0,
    description: 'Kukyala ceremony coverage with full equipment setup',
    teamMembers: ['staff1', 'staff3'],
    equipment: ['eq1', 'eq4'],
    dailyFeedEntries: [],
    deliverables: [
      {
        id: 'del3',
        type: 'full_video',
        title: 'Kukyala Ceremony',
        status: 'completed',
        completedDate: new Date('2025-10-05')
      },
      {
        id: 'del4',
        type: 'short_video',
        title: 'Kukyala Highlights',
        status: 'completed',
        completedDate: new Date('2025-10-05')
      }
    ],
    files: []
  },
  {
    name: 'Lydia & Brian Wedding',
    clientId: 'client1',
    status: 'completed',
    startDate: new Date('2025-10-04'),
    expectedEndDate: new Date('2025-10-06'),
    actualEndDate: new Date('2025-10-06'),
    totalAmount: 1400000,
    paidAmount: 1400000,
    creditAmount: 0,
    description: 'Full wedding coverage with complete equipment and team',
    teamMembers: ['staff1', 'staff2', 'staff3'],
    equipment: ['eq1', 'eq2', 'eq3', 'eq4'],
    dailyFeedEntries: [],
    deliverables: [
      {
        id: 'del5',
        type: 'full_video',
        title: 'Wedding Ceremony',
        status: 'completed',
        completedDate: new Date('2025-10-06')
      },
      {
        id: 'del6',
        type: 'short_video',
        title: 'Wedding Highlights',
        status: 'completed',
        completedDate: new Date('2025-10-06')
      }
    ],
    files: []
  }
];

// Sample Clients - Real Business Agencies
export const sampleClients: Omit<Client, 'id' | 'createdAt' | 'updatedAt'>[] = [
  {
    name: 'Davile',
    company: 'Davile Productions',
    email: 'contact@davile.ug',
    phone: '+256-700-123456',
    projects: [],
    totalRevenue: 4300000,
    creditOwed: 0,
    lifetimeValue: 4300000,
    notes: 'Major client for introduction videos and promotional content'
  },
  {
    name: 'Jose Romantick',
    company: 'Jose Romantick Entertainment',
    email: 'info@joseromantick.com',
    phone: '+256-700-234567',
    projects: [],
    totalRevenue: 1540000,
    creditOwed: 790000,
    lifetimeValue: 1540000,
    notes: 'Entertainment industry client, frequent video editing and equipment rental'
  },
  {
    name: 'Fenon',
    company: 'Fenon Events',
    email: 'bookings@fenon.ug',
    phone: '+256-700-345678',
    projects: [],
    totalRevenue: 400000,
    creditOwed: 200000,
    lifetimeValue: 400000,
    notes: 'Event management company, press conferences and promotional videos'
  },
  {
    name: 'Moxsag Videos',
    company: 'Moxsag Video Productions',
    email: 'hello@moxsag.com',
    phone: '+256-700-456789',
    projects: [],
    totalRevenue: 1000000,
    creditOwed: 0,
    lifetimeValue: 1000000,
    notes: 'Multi-day farm video documentation project'
  },
  {
    name: 'Davy',
    company: 'Davy Events & Media',
    email: 'davy@events.ug',
    phone: '+256-700-567890',
    projects: [],
    totalRevenue: 1000000,
    creditOwed: 0,
    lifetimeValue: 1000000,
    notes: 'Conference video coverage specialist'
  },
  {
    name: 'Wakati',
    company: 'Wakati Media',
    email: 'info@wakati.ug',
    phone: '+256-700-678901',
    projects: [],
    totalRevenue: 300000,
    creditOwed: 0,
    lifetimeValue: 300000,
    notes: 'Corporate video production client'
  }
];

// Sample Staff
export const sampleStaff: Omit<Staff, 'id' | 'createdAt' | 'updatedAt'>[] = [
  {
    name: 'John Cameraman',
    email: 'john@andysbusiness.com',
    phone: '+1-555-1111',
    role: 'shooter',
    skills: ['Wedding Photography', 'Corporate Events', 'Drone Operation'],
    hourlyRate: 50,
    totalEarnings: 2400,
    projects: [],
    availability: true,
    notes: 'Experienced shooter, excellent with clients'
  },
  {
    name: 'Lisa Editor',
    email: 'lisa@andysbusiness.com',
    phone: '+1-555-2222',
    role: 'editor',
    skills: ['Video Editing', 'Color Grading', 'Motion Graphics'],
    hourlyRate: 40,
    totalEarnings: 1800,
    projects: [],
    availability: true,
    notes: 'Creative editor, fast turnaround times'
  },
  {
    name: 'Mike SoundTech',
    email: 'mike@andysbusiness.com',
    phone: '+1-555-3333',
    role: 'sound_engineer',
    skills: ['Audio Recording', 'Sound Mixing', 'Equipment Setup'],
    hourlyRate: 35,
    totalEarnings: 1200,
    projects: [],
    availability: false,
    notes: 'Audio specialist, currently on another project'
  }
];

// Sample Equipment
export const sampleEquipment: Omit<Equipment, 'id' | 'createdAt' | 'updatedAt'>[] = [
  {
    name: 'Canon EOS R5',
    type: 'camera',
    model: 'Canon EOS R5',
    serialNumber: 'CR5-001',
    status: 'available',
    condition: 'excellent',
    purchaseDate: new Date('2023-06-15'),
    purchasePrice: 3900,
    currentValue: 3500,
    maintenanceHistory: [],
    bookings: []
  },
  {
    name: 'DJI Ronin-S Gimbal',
    type: 'gimbal',
    model: 'DJI Ronin-S',
    serialNumber: 'RS-002',
    status: 'booked',
    condition: 'good',
    purchaseDate: new Date('2023-03-20'),
    purchasePrice: 800,
    currentValue: 650,
    maintenanceHistory: [],
    bookings: []
  },
  {
    name: 'Rode Wireless GO II',
    type: 'microphone',
    model: 'Rode Wireless GO II',
    serialNumber: 'RW-003',
    status: 'available',
    condition: 'excellent',
    purchaseDate: new Date('2023-08-10'),
    purchasePrice: 300,
    currentValue: 280,
    maintenanceHistory: [],
    bookings: []
  }
];