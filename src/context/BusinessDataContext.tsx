import React, { createContext, useContext, useState, ReactNode } from 'react';
import { 
  DailyFeedEntry, 
  DailyFeedActivity,
  Project, 
  Client, 
  Staff, 
  Equipment, 
  ExecutionStatement,
  FinancialRecord,
  FinancialSummary 
} from '../types';

interface BusinessDataContextType {
  // Daily Feed Transactions
  dailyFeedEntries: DailyFeedEntry[];
  addDailyFeedEntry: (entry: Omit<DailyFeedEntry, 'id' | 'createdAt'>) => void;
  updateDailyFeedEntry: (id: string, updates: Partial<DailyFeedEntry>) => void;
  deleteDailyFeedEntry: (id: string) => void;

  // Daily Feed Activities
  dailyFeedActivities: DailyFeedActivity[];
  addDailyFeedActivity: (activity: Omit<DailyFeedActivity, 'id' | 'createdAt'>) => void;
  updateDailyFeedActivity: (id: string, updates: Partial<DailyFeedActivity>) => void;
  deleteDailyFeedActivity: (id: string) => void;

  // Projects
  projects: Project[];
  addProject: (project: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  getProject: (id: string) => Project | undefined;

  // Clients
  clients: Client[];
  addClient: (client: Omit<Client, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateClient: (id: string, updates: Partial<Client>) => void;
  deleteClient: (id: string) => void;

  // Staff
  staff: Staff[];
  addStaff: (staff: Omit<Staff, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateStaff: (id: string, updates: Partial<Staff>) => void;
  deleteStaff: (id: string) => void;

  // Equipment
  equipment: Equipment[];
  addEquipment: (equipment: Omit<Equipment, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateEquipment: (id: string, updates: Partial<Equipment>) => void;
  deleteEquipment: (id: string) => void;

  // Execution Statements
  executionStatements: ExecutionStatement[];
  addExecutionStatement: (statement: Omit<ExecutionStatement, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateExecutionStatement: (id: string, updates: Partial<ExecutionStatement>) => void;

  // Financial Records
  financialRecords: FinancialRecord[];
  addFinancialRecord: (record: Omit<FinancialRecord, 'id' | 'createdAt'>) => void;
  getFinancialSummary: (startDate: Date, endDate: Date) => FinancialSummary;
}

const BusinessDataContext = createContext<BusinessDataContextType | undefined>(undefined);

export const useBusinessData = () => {
  const context = useContext(BusinessDataContext);
  if (context === undefined) {
    throw new Error('useBusinessData must be used within a BusinessDataProvider');
  }
  return context;
};

interface BusinessDataProviderProps {
  children: ReactNode;
}

export const BusinessDataProvider: React.FC<BusinessDataProviderProps> = ({ children }) => {
  const [dailyFeedEntries, setDailyFeedEntries] = useState<DailyFeedEntry[]>([]);
  const [dailyFeedActivities, setDailyFeedActivities] = useState<DailyFeedActivity[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [staff, setStaff] = useState<Staff[]>([]);
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [executionStatements, setExecutionStatements] = useState<ExecutionStatement[]>([]);
  const [financialRecords, setFinancialRecords] = useState<FinancialRecord[]>([]);

  // Initialize with sample data
  React.useEffect(() => {
    const initializeSampleData = async () => {
      // Only initialize if no data exists
      if (dailyFeedEntries.length === 0) {
        try {
          // Import sample data
          const { sampleDailyFeedEntries, sampleProjects, sampleClients, sampleStaff, sampleEquipment } = await import('../utils/sampleData');
          
          // Initialize daily feed entries
          sampleDailyFeedEntries.forEach(entry => {
            addDailyFeedEntry(entry);
          });
          
          // Initialize clients
          sampleClients.forEach(client => {
            addClient(client);
          });
          
          // Initialize projects
          sampleProjects.forEach(project => {
            addProject(project);
          });
          
          // Initialize staff
          sampleStaff.forEach(staff => {
            addStaff(staff);
          });
          
          // Initialize equipment
          sampleEquipment.forEach(equipment => {
            addEquipment(equipment);
          });
          
        } catch (error) {
          console.log('Sample data not loaded:', error);
        }
      }
    };
    
    initializeSampleData();
  }, []);

  // Helper function to generate IDs
  const generateId = () => Math.random().toString(36).substr(2, 9);

  // Daily Feed functions
  const addDailyFeedEntry = (entry: Omit<DailyFeedEntry, 'id' | 'createdAt'>) => {
    const newEntry: DailyFeedEntry = {
      ...entry,
      id: generateId(),
      createdAt: new Date()
    };
    setDailyFeedEntries(prev => [...prev, newEntry]);
  };

  const updateDailyFeedEntry = (id: string, updates: Partial<DailyFeedEntry>) => {
    setDailyFeedEntries(prev => 
      prev.map(entry => entry.id === id ? { ...entry, ...updates } : entry)
    );
  };

  const deleteDailyFeedEntry = (id: string) => {
    setDailyFeedEntries(prev => prev.filter(entry => entry.id !== id));
  };

  // Daily Feed Activity functions
  const addDailyFeedActivity = (activity: Omit<DailyFeedActivity, 'id' | 'createdAt'>) => {
    const newActivity: DailyFeedActivity = {
      ...activity,
      id: generateId(),
      createdAt: new Date()
    };
    setDailyFeedActivities(prev => [newActivity, ...prev]);
  };

  const updateDailyFeedActivity = (id: string, updates: Partial<DailyFeedActivity>) => {
    setDailyFeedActivities(prev => 
      prev.map(activity => activity.id === id ? { ...activity, ...updates } : activity)
    );
  };

  const deleteDailyFeedActivity = (id: string) => {
    setDailyFeedActivities(prev => prev.filter(activity => activity.id !== id));
  };

  // Project functions
  const addProject = (project: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newProject: Project = {
      ...project,
      id: generateId(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    setProjects(prev => [...prev, newProject]);
  };

  const updateProject = (id: string, updates: Partial<Project>) => {
    setProjects(prev => 
      prev.map(project => 
        project.id === id 
          ? { ...project, ...updates, updatedAt: new Date() } 
          : project
      )
    );
  };

  const deleteProject = (id: string) => {
    setProjects(prev => prev.filter(project => project.id !== id));
  };

  const getProject = (id: string) => {
    return projects.find(project => project.id === id);
  };

  // Client functions
  const addClient = (client: Omit<Client, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newClient: Client = {
      ...client,
      id: generateId(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    setClients(prev => [...prev, newClient]);
  };

  const updateClient = (id: string, updates: Partial<Client>) => {
    setClients(prev => 
      prev.map(client => 
        client.id === id 
          ? { ...client, ...updates, updatedAt: new Date() } 
          : client
      )
    );
  };

  const deleteClient = (id: string) => {
    setClients(prev => prev.filter(client => client.id !== id));
  };

  // Staff functions
  const addStaff = (staffMember: Omit<Staff, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newStaff: Staff = {
      ...staffMember,
      id: generateId(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    setStaff(prev => [...prev, newStaff]);
  };

  const updateStaff = (id: string, updates: Partial<Staff>) => {
    setStaff(prev => 
      prev.map(staffMember => 
        staffMember.id === id 
          ? { ...staffMember, ...updates, updatedAt: new Date() } 
          : staffMember
      )
    );
  };

  const deleteStaff = (id: string) => {
    setStaff(prev => prev.filter(staffMember => staffMember.id !== id));
  };

  // Equipment functions
  const addEquipment = (equipmentItem: Omit<Equipment, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newEquipment: Equipment = {
      ...equipmentItem,
      id: generateId(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    setEquipment(prev => [...prev, newEquipment]);
  };

  const updateEquipment = (id: string, updates: Partial<Equipment>) => {
    setEquipment(prev => 
      prev.map(equipmentItem => 
        equipmentItem.id === id 
          ? { ...equipmentItem, ...updates, updatedAt: new Date() } 
          : equipmentItem
      )
    );
  };

  const deleteEquipment = (id: string) => {
    setEquipment(prev => prev.filter(equipmentItem => equipmentItem.id !== id));
  };

  // Execution Statement functions
  const addExecutionStatement = (statement: Omit<ExecutionStatement, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newStatement: ExecutionStatement = {
      ...statement,
      id: generateId(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    setExecutionStatements(prev => [...prev, newStatement]);
  };

  const updateExecutionStatement = (id: string, updates: Partial<ExecutionStatement>) => {
    setExecutionStatements(prev => 
      prev.map(statement => 
        statement.id === id 
          ? { ...statement, ...updates, updatedAt: new Date() } 
          : statement
      )
    );
  };

  // Financial functions
  const addFinancialRecord = (record: Omit<FinancialRecord, 'id' | 'createdAt'>) => {
    const newRecord: FinancialRecord = {
      ...record,
      id: generateId(),
      createdAt: new Date()
    };
    setFinancialRecords(prev => [...prev, newRecord]);
  };

  const getFinancialSummary = (startDate: Date, endDate: Date): FinancialSummary => {
    const recordsInPeriod = financialRecords.filter(record => 
      record.date >= startDate && record.date <= endDate
    );

    const totalRevenue = recordsInPeriod
      .filter(record => record.type === 'income')
      .reduce((sum, record) => sum + record.amount, 0);

    const totalExpenses = recordsInPeriod
      .filter(record => record.type === 'expense')
      .reduce((sum, record) => sum + record.amount, 0);

    const netProfit = totalRevenue - totalExpenses;
    const profitMargin = totalRevenue > 0 ? (netProfit / totalRevenue) * 100 : 0;

    // Calculate outstanding credit from clients
    const outstandingCredit = clients.reduce((sum, client) => sum + client.creditOwed, 0);

    return {
      period: 'custom',
      startDate,
      endDate,
      totalRevenue,
      totalExpenses,
      netProfit,
      profitMargin,
      outstandingCredit
    };
  };

  const value: BusinessDataContextType = {
    dailyFeedEntries,
    addDailyFeedEntry,
    updateDailyFeedEntry,
    deleteDailyFeedEntry,
    dailyFeedActivities,
    addDailyFeedActivity,
    updateDailyFeedActivity,
    deleteDailyFeedActivity,
    projects,
    addProject,
    updateProject,
    deleteProject,
    getProject,
    clients,
    addClient,
    updateClient,
    deleteClient,
    staff,
    addStaff,
    updateStaff,
    deleteStaff,
    equipment,
    addEquipment,
    updateEquipment,
    deleteEquipment,
    executionStatements,
    addExecutionStatement,
    updateExecutionStatement,
    financialRecords,
    addFinancialRecord,
    getFinancialSummary
  };

  return (
    <BusinessDataContext.Provider value={value}>
      {children}
    </BusinessDataContext.Provider>
  );
};