import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Button,
  Card,
  CardContent,
  Avatar,
  Chip,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Divider,
  IconButton,
  InputAdornment,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  AccessTime as TimeIcon,
  Work as WorkIcon,
  Person as PersonIcon,
  CameraAlt as CameraIcon,
  CheckCircle as CheckIcon,
  Assignment as TaskIcon,
  Comment as CommentIcon,
  Refresh as RefreshIcon,
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import { useBusinessData } from '../../context/BusinessDataContext';
import { DailyFeedActivity } from '../../types';

const TrueDailyFeed: React.FC = () => {
  const { user } = useAuth();
  const { dailyFeedActivities, addDailyFeedActivity } = useBusinessData();
  
  // Initialize with sample data if empty
  React.useEffect(() => {
    if (dailyFeedActivities.length === 0) {
      const sampleActivities = [
        {
          type: 'task_update' as const,
          title: 'Completed video editing for Davile project',
          description: 'Finished editing the introduction video for Maseka project. Ready for client review.',
          timestamp: new Date(2025, 10, 14, 10, 30),
          author: 'Andy Lukyamuzi',
          projectId: 'proj1',
          status: 'completed' as const
        },
        {
          type: 'equipment_update' as const,
          title: 'Canon EOS R5 maintenance scheduled',
          description: 'Camera needs lens cleaning and firmware update. Booking service for tomorrow.',
          timestamp: new Date(2025, 10, 14, 9, 15),
          author: 'Andy Lukyamuzi',
          priority: 'medium' as const
        },
        {
          type: 'client_interaction' as const,
          title: 'Called Jose Romantick about equipment rental',
          description: 'Discussed additional lighting equipment for upcoming Total project. Client approved extra cost.',
          timestamp: new Date(2025, 10, 14, 8, 45),
          author: 'Andy Lukyamuzi',
          projectId: 'proj2'
        },
        {
          type: 'project_milestone' as const,
          title: 'Moxsag farm video project - Day 2 wrap',
          description: 'Successfully completed second day of farm documentation. Weather was perfect, got great footage.',
          timestamp: new Date(2025, 10, 13, 17, 20),
          author: 'Andy Lukyamuzi',
          status: 'completed' as const
        },
        {
          type: 'team_note' as const,
          title: 'Planning meeting with sound engineer',
          description: 'Scheduled audio setup discussion for Knight Frank promotional video. Need wireless mic setup.',
          timestamp: new Date(2025, 10, 13, 14, 10),
          author: 'Andy Lukyamuzi',
          priority: 'high' as const
        }
      ];
      
      sampleActivities.forEach(activity => addDailyFeedActivity(activity));
    }
  }, [dailyFeedActivities.length, addDailyFeedActivity]);

  const [open, setOpen] = useState(false);
  const [newItem, setNewItem] = useState({
    type: 'general' as DailyFeedActivity['type'],
    title: '',
    description: '',
    priority: 'medium' as 'low' | 'medium' | 'high'
  });

  const getTypeIcon = (type: DailyFeedActivity['type']) => {
    switch (type) {
      case 'task_update': return <TaskIcon />;
      case 'project_milestone': return <WorkIcon />;
      case 'equipment_update': return <CameraIcon />;
      case 'team_note': return <PersonIcon />;
      case 'client_interaction': return <CommentIcon />;
      default: return <CommentIcon />;
    }
  };

  const getTypeColor = (type: DailyFeedActivity['type']) => {
    switch (type) {
      case 'task_update': return 'primary';
      case 'project_milestone': return 'success';
      case 'equipment_update': return 'warning';
      case 'team_note': return 'info';
      case 'client_interaction': return 'secondary';
      default: return 'default';
    }
  };

  const getPriorityColor = (priority?: string) => {
    switch (priority) {
      case 'high': return 'error';
      case 'medium': return 'warning';
      case 'low': return 'success';
      default: return 'default';
    }
  };

  const formatTimeAgo = (timestamp: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - timestamp.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  const handleAddItem = () => {
    if (!newItem.title.trim()) return;

    const activity = {
      ...newItem,
      timestamp: new Date(),
      author: user?.name || 'Unknown User'
    };

    addDailyFeedActivity(activity);
    setNewItem({ type: 'general', title: '', description: '', priority: 'medium' });
    setOpen(false);
  };

  const todayItems = dailyFeedActivities.filter(item => {
    const today = new Date();
    const itemDate = new Date(item.timestamp);
    return itemDate.toDateString() === today.toDateString();
  });

  const yesterdayItems = dailyFeedActivities.filter(item => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const itemDate = new Date(item.timestamp);
    return itemDate.toDateString() === yesterday.toDateString();
  });

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" gutterBottom fontWeight="bold" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <TimeIcon />
          Daily Feed
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="outlined"
            startIcon={<RefreshIcon />}
            onClick={() => window.location.reload()}
          >
            Refresh
          </Button>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setOpen(true)}
            size="large"
          >
            Add Update
          </Button>
        </Box>
      </Box>

      {/* Quick Stats */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h3" color="primary.main" fontWeight="bold">
                {todayItems.length}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Today's Updates
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h3" color="success.main" fontWeight="bold">
                {dailyFeedActivities.filter(item => item.status === 'completed').length}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Completed Tasks
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h3" color="warning.main" fontWeight="bold">
                {dailyFeedActivities.filter(item => item.priority === 'high').length}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                High Priority
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography variant="h3" color="info.main" fontWeight="bold">
                {dailyFeedActivities.filter(item => item.type === 'project_milestone').length}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Project Milestones
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Today's Activity */}
      <Paper sx={{ mb: 3 }}>
        <Box sx={{ p: 3, borderBottom: '1px solid #eee' }}>
          <Typography variant="h6" fontWeight="bold">
            Today - {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </Typography>
        </Box>
        <List>
          {todayItems.length > 0 ? (
            todayItems.map((item, index) => (
              <React.Fragment key={item.id}>
                <ListItem alignItems="flex-start">
                  <ListItemAvatar>
                    <Avatar sx={{ bgcolor: `${getTypeColor(item.type)}.main` }}>
                      {getTypeIcon(item.type)}
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Typography variant="subtitle1" fontWeight="bold">
                          {item.title}
                        </Typography>
                        <Chip 
                          label={item.type.replace('_', ' ')} 
                          size="small" 
                          color={getTypeColor(item.type) as any}
                        />
                        {item.priority && (
                          <Chip 
                            label={item.priority} 
                            size="small" 
                            color={getPriorityColor(item.priority) as any}
                          />
                        )}
                        {item.status && (
                          <Chip 
                            label={item.status} 
                            size="small" 
                            variant="outlined"
                          />
                        )}
                      </Box>
                    }
                    secondary={
                      <Box>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                          {item.description}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {item.author} • {formatTimeAgo(item.timestamp)}
                        </Typography>
                      </Box>
                    }
                  />
                </ListItem>
                {index < todayItems.length - 1 && <Divider variant="inset" component="li" />}
              </React.Fragment>
            ))
          ) : (
            <ListItem>
              <ListItemText 
                primary="No updates today yet"
                secondary="Add your first update of the day!"
                sx={{ textAlign: 'center', py: 2 }}
              />
            </ListItem>
          )}
        </List>
      </Paper>

      {/* Yesterday's Activity */}
      {yesterdayItems.length > 0 && (
        <Paper>
          <Box sx={{ p: 3, borderBottom: '1px solid #eee' }}>
            <Typography variant="h6" fontWeight="bold" color="text.secondary">
              Yesterday
            </Typography>
          </Box>
          <List>
            {yesterdayItems.map((item, index) => (
              <React.Fragment key={item.id}>
                <ListItem alignItems="flex-start">
                  <ListItemAvatar>
                    <Avatar sx={{ bgcolor: `${getTypeColor(item.type)}.main`, opacity: 0.7 }}>
                      {getTypeIcon(item.type)}
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Typography variant="subtitle1" fontWeight="bold" sx={{ opacity: 0.8 }}>
                          {item.title}
                        </Typography>
                        <Chip 
                          label={item.type.replace('_', ' ')} 
                          size="small" 
                          color={getTypeColor(item.type) as any}
                          sx={{ opacity: 0.7 }}
                        />
                      </Box>
                    }
                    secondary={
                      <Box>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1, opacity: 0.8 }}>
                          {item.description}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {item.author} • {formatTimeAgo(item.timestamp)}
                        </Typography>
                      </Box>
                    }
                  />
                </ListItem>
                {index < yesterdayItems.length - 1 && <Divider variant="inset" component="li" />}
              </React.Fragment>
            ))}
          </List>
        </Paper>
      )}

      {/* Add Update Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Add Daily Update</DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12} md={6}>
              <TextField
                select
                fullWidth
                label="Update Type"
                value={newItem.type}
                onChange={(e) => setNewItem(prev => ({ ...prev, type: e.target.value as DailyFeedActivity['type'] }))}
                SelectProps={{ native: true }}
              >
                <option value="general">General Update</option>
                <option value="task_update">Task Update</option>
                <option value="project_milestone">Project Milestone</option>
                <option value="equipment_update">Equipment Update</option>
                <option value="team_note">Team Note</option>
                <option value="client_interaction">Client Interaction</option>
              </TextField>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                select
                fullWidth
                label="Priority"
                value={newItem.priority}
                onChange={(e) => setNewItem(prev => ({ ...prev, priority: e.target.value as 'low' | 'medium' | 'high' }))}
                SelectProps={{ native: true }}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </TextField>
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Title"
                value={newItem.title}
                onChange={(e) => setNewItem(prev => ({ ...prev, title: e.target.value }))}
                placeholder="What did you accomplish or want to note?"
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description"
                multiline
                rows={3}
                value={newItem.description}
                onChange={(e) => setNewItem(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Add more details about this update..."
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button
            onClick={handleAddItem}
            variant="contained"
            disabled={!newItem.title.trim()}
          >
            Add Update
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default TrueDailyFeed;