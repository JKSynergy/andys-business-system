import React from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  LinearProgress,
  Chip,
} from '@mui/material';
import {
  TrendingUp as TrendingUpIcon,
  Work as WorkIcon,
  People as PeopleIcon,
  AccountBalance as AccountBalanceIcon,
  Assignment as AssignmentIcon,
  Schedule as ScheduleIcon,
} from '@mui/icons-material';
import { useBusinessData } from '../../context/BusinessDataContext';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactElement;
  color: string;
  subtitle?: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, color, subtitle }) => (
  <Card elevation={2} sx={{ height: '100%' }}>
    <CardContent>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 48,
            height: 48,
            borderRadius: 2,
            backgroundColor: `${color}.light`,
            color: `${color}.main`,
            mr: 2,
          }}
        >
          {icon}
        </Box>
        <Box>
          <Typography variant="h4" component="div" fontWeight="bold">
            {value}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {title}
          </Typography>
          {subtitle && (
            <Typography variant="caption" color="text.secondary">
              {subtitle}
            </Typography>
          )}
        </Box>
      </Box>
    </CardContent>
  </Card>
);

const Dashboard: React.FC = () => {
  const { projects, clients, staff, dailyFeedEntries, financialRecords } = useBusinessData();

  // Calculate statistics
  const activeProjects = projects.filter(p => p.status === 'in_progress' || p.status === 'planning').length;
  const completedProjects = projects.filter(p => p.status === 'completed').length;
  const totalRevenue = dailyFeedEntries.reduce((sum, entry) => sum + entry.amount, 0);
  const totalExpenses = dailyFeedEntries.reduce((sum, entry) => sum + entry.expenditure, 0);
  const netProfit = totalRevenue - totalExpenses;

  // Recent projects for display
  const recentProjects = projects
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  // Upcoming deliverables
  const upcomingDeliverables = projects
    .flatMap(project => 
      project.deliverables
        .filter(d => d.status !== 'completed' && d.dueDate)
        .map(d => ({ ...d, projectName: project.name }))
    )
    .sort((a, b) => new Date(a.dueDate!).getTime() - new Date(b.dueDate!).getTime())
    .slice(0, 5);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'success';
      case 'in_progress': return 'primary';
      case 'planning': return 'warning';
      case 'review': return 'info';
      default: return 'default';
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom fontWeight="bold">
        Dashboard Overview
      </Typography>
      
      {/* Statistics Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Active Projects"
            value={activeProjects}
            icon={<WorkIcon />}
            color="primary"
            subtitle="Currently in progress"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Revenue"
            value={`UGX ${totalRevenue.toLocaleString()}`}
            icon={<TrendingUpIcon />}
            color="success"
            subtitle="This period"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Clients"
            value={clients.length}
            icon={<PeopleIcon />}
            color="info"
            subtitle="Active clients"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Net Profit"
            value={`UGX ${netProfit.toLocaleString()}`}
            icon={<AccountBalanceIcon />}
            color={netProfit >= 0 ? "success" : "error"}
            subtitle="Revenue - Expenses"
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Recent Projects */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, height: 400 }}>
            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <WorkIcon />
              Recent Projects
            </Typography>
            <Box sx={{ mt: 2 }}>
              {recentProjects.length > 0 ? (
                recentProjects.map((project) => (
                  <Box
                    key={project.id}
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      py: 2,
                      borderBottom: '1px solid #eee',
                    }}
                  >
                    <Box>
                      <Typography variant="subtitle2" fontWeight="bold">
                        {project.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {clients.find(c => c.id === project.clientId)?.name || 'Unknown Client'}
                      </Typography>
                    </Box>
                    <Chip
                      label={project.status.replace('_', ' ')}
                      color={getStatusColor(project.status) as any}
                      size="small"
                    />
                  </Box>
                ))
              ) : (
                <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 4 }}>
                  No projects yet. Create your first project!
                </Typography>
              )}
            </Box>
          </Paper>
        </Grid>

        {/* Upcoming Deliverables */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, height: 400 }}>
            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <ScheduleIcon />
              Upcoming Deliverables
            </Typography>
            <Box sx={{ mt: 2 }}>
              {upcomingDeliverables.length > 0 ? (
                upcomingDeliverables.map((deliverable) => (
                  <Box
                    key={deliverable.id}
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      py: 2,
                      borderBottom: '1px solid #eee',
                    }}
                  >
                    <Box>
                      <Typography variant="subtitle2" fontWeight="bold">
                        {deliverable.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {deliverable.projectName}
                      </Typography>
                    </Box>
                    <Box sx={{ textAlign: 'right' }}>
                      <Typography variant="body2" color="text.secondary">
                        {deliverable.dueDate && new Date(deliverable.dueDate).toLocaleDateString()}
                      </Typography>
                      <Chip
                        label={deliverable.status.replace('_', ' ')}
                        color={getStatusColor(deliverable.status) as any}
                        size="small"
                      />
                    </Box>
                  </Box>
                ))
              ) : (
                <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 4 }}>
                  No upcoming deliverables
                </Typography>
              )}
            </Box>
          </Paper>
        </Grid>

        {/* Financial Overview */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <AccountBalanceIcon />
              Financial Overview
            </Typography>
            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid item xs={12} sm={4}>
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Total Revenue
                  </Typography>
                  <Typography variant="h5" color="success.main" fontWeight="bold">
                    ${totalRevenue.toLocaleString()}
                  </Typography>
                  <LinearProgress
                    variant="determinate"
                    value={totalRevenue > 0 ? 100 : 0}
                    color="success"
                    sx={{ mt: 1 }}
                  />
                </Box>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Total Expenses
                  </Typography>
                  <Typography variant="h5" color="error.main" fontWeight="bold">
                    ${totalExpenses.toLocaleString()}
                  </Typography>
                  <LinearProgress
                    variant="determinate"
                    value={totalRevenue > 0 ? (totalExpenses / totalRevenue) * 100 : 0}
                    color="error"
                    sx={{ mt: 1 }}
                  />
                </Box>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Net Profit
                  </Typography>
                  <Typography 
                    variant="h5" 
                    color={netProfit >= 0 ? "success.main" : "error.main"} 
                    fontWeight="bold"
                  >
                    ${netProfit.toLocaleString()}
                  </Typography>
                  <LinearProgress
                    variant="determinate"
                    value={totalRevenue > 0 ? Math.abs(netProfit / totalRevenue) * 100 : 0}
                    color={netProfit >= 0 ? "success" : "error"}
                    sx={{ mt: 1 }}
                  />
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;