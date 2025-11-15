import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Chip,
  Grid,
  InputAdornment,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Search as SearchIcon,
  Today as TodayIcon,
} from '@mui/icons-material';
// import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { useBusinessData } from '../../context/BusinessDataContext';
import { useAuth } from '../../context/AuthContext';
import { DailyFeedEntry } from '../../types';

const DailyFeed: React.FC = () => {
  const { user } = useAuth();
  const { dailyFeedEntries, addDailyFeedEntry, updateDailyFeedEntry, deleteDailyFeedEntry, projects } = useBusinessData();
  
  const [open, setOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<DailyFeedEntry | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDate, setFilterDate] = useState<Date | null>(null);
  
  const [formData, setFormData] = useState({
    date: new Date(),
    agency: '',
    projectName: '',
    amount: 0,
    paymentType: 'cash' as 'cash' | 'credit',
    balance: 0,
    expenditure: 0,
    takeHome: 0,
    notes: '',
    projectId: '',
  });

  const handleOpen = () => {
    setOpen(true);
    setEditingEntry(null);
    setFormData({
      date: new Date(),
      agency: '',
      projectName: '',
      amount: 0,
      paymentType: 'cash',
      balance: 0,
      expenditure: 0,
      takeHome: 0,
      notes: '',
      projectId: '',
    });
  };

  const handleEdit = (entry: DailyFeedEntry) => {
    setEditingEntry(entry);
    setFormData({
      date: new Date(entry.date),
      agency: entry.agency,
      projectName: entry.projectName,
      amount: entry.amount,
      paymentType: entry.paymentType,
      balance: entry.balance,
      expenditure: entry.expenditure,
      takeHome: entry.takeHome,
      notes: entry.notes || '',
      projectId: entry.projectId || '',
    });
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingEntry(null);
  };

  const handleSubmit = () => {
    if (!user) return;

    const entryData = {
      ...formData,
      createdBy: user.id,
    };

    if (editingEntry) {
      updateDailyFeedEntry(editingEntry.id, entryData);
    } else {
      addDailyFeedEntry(entryData);
    }
    
    handleClose();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this entry?')) {
      deleteDailyFeedEntry(id);
    }
  };

  // Calculate take home automatically
  React.useEffect(() => {
    const takeHome = formData.amount - formData.expenditure;
    setFormData(prev => ({ ...prev, takeHome }));
  }, [formData.amount, formData.expenditure]);

  // Filter entries
  const filteredEntries = dailyFeedEntries.filter(entry => {
    const matchesSearch = 
      entry.agency.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (entry.notes && entry.notes.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesDate = !filterDate || 
      new Date(entry.date).toDateString() === filterDate.toDateString();

    return matchesSearch && matchesDate;
  });

  // Sort entries by date (newest first)
  const sortedEntries = filteredEntries.sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const totalAmount = filteredEntries.reduce((sum, entry) => sum + entry.amount, 0);
  const totalExpenditure = filteredEntries.reduce((sum, entry) => sum + entry.expenditure, 0);
  const totalTakeHome = filteredEntries.reduce((sum, entry) => sum + entry.takeHome, 0);

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" gutterBottom fontWeight="bold" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <TodayIcon />
          Transaction Log
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleOpen}
          size="large"
        >
          Add Transaction
        </Button>
      </Box>

      {/* Filters */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              label="Filter by Date"
              type="date"
              value={filterDate ? filterDate.toISOString().split('T')[0] : ''}
              onChange={(e) => setFilterDate(e.target.value ? new Date(e.target.value) : null)}
              InputLabelProps={{
                shrink: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={2}>
            <Button
              variant="outlined"
              onClick={() => {
                setSearchTerm('');
                setFilterDate(null);
              }}
              fullWidth
            >
              Clear Filters
            </Button>
          </Grid>
        </Grid>

        {/* Summary */}
        <Box sx={{ mt: 3, display: 'flex', gap: 3, flexWrap: 'wrap' }}>
          <Box>
            <Typography variant="body2" color="text.secondary">Total Revenue</Typography>
            <Typography variant="h6" color="success.main" fontWeight="bold">
              UGX {totalAmount.toLocaleString()}
            </Typography>
          </Box>
          <Box>
            <Typography variant="body2" color="text.secondary">Total Expenditure</Typography>
            <Typography variant="h6" color="error.main" fontWeight="bold">
              UGX {totalExpenditure.toLocaleString()}
            </Typography>
          </Box>
          <Box>
            <Typography variant="body2" color="text.secondary">Total Take Home</Typography>
            <Typography variant="h6" color="primary.main" fontWeight="bold">
              UGX {totalTakeHome.toLocaleString()}
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Entries Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: 'grey.50' }}>
              <TableCell><strong>Date</strong></TableCell>
              <TableCell><strong>Agency</strong></TableCell>
              <TableCell><strong>Project</strong></TableCell>
              <TableCell align="right"><strong>Amount</strong></TableCell>
              <TableCell><strong>Payment</strong></TableCell>
              <TableCell align="right"><strong>Expenditure</strong></TableCell>
              <TableCell align="right"><strong>Take Home</strong></TableCell>
              <TableCell><strong>Notes</strong></TableCell>
              <TableCell align="center"><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {sortedEntries.length > 0 ? (
              sortedEntries.map((entry) => (
                <TableRow key={entry.id} hover>
                  <TableCell>
                    {new Date(entry.date).toLocaleDateString()}
                  </TableCell>
                  <TableCell>{entry.agency}</TableCell>
                  <TableCell>{entry.projectName}</TableCell>
                  <TableCell align="right" sx={{ color: 'success.main', fontWeight: 'bold' }}>
                    UGX {entry.amount.toLocaleString()}
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={entry.paymentType}
                      color={entry.paymentType === 'cash' ? 'success' : 'warning'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="right" sx={{ color: 'error.main' }}>
                    UGX {entry.expenditure.toLocaleString()}
                  </TableCell>
                  <TableCell align="right" sx={{ color: 'primary.main', fontWeight: 'bold' }}>
                    UGX {entry.takeHome.toLocaleString()}
                  </TableCell>
                  <TableCell>
                    {entry.notes && entry.notes.length > 50
                      ? `${entry.notes.substring(0, 50)}...`
                      : entry.notes}
                  </TableCell>
                  <TableCell align="center">
                    <IconButton
                      size="small"
                      onClick={() => handleEdit(entry)}
                      color="primary"
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => handleDelete(entry.id)}
                      color="error"
                    >
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={9} align="center" sx={{ py: 4 }}>
                  <Typography variant="body1" color="text.secondary">
                    {dailyFeedEntries.length === 0 
                      ? "No transactions yet. Add your first transaction!"
                      : "No transactions match your search criteria."
                    }
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Add/Edit Dialog */}
      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        <DialogTitle>
          {editingEntry ? 'Edit Transaction' : 'Add Transaction'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Date"
                type="date"
                value={formData.date.toISOString().split('T')[0]}
                onChange={(e) => setFormData(prev => ({ ...prev, date: new Date(e.target.value) }))}
                InputLabelProps={{
                  shrink: true,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Agency"
                value={formData.agency}
                onChange={(e) => setFormData(prev => ({ ...prev, agency: e.target.value }))}
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Project Name"
                value={formData.projectName}
                onChange={(e) => setFormData(prev => ({ ...prev, projectName: e.target.value }))}
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Link to Project</InputLabel>
                <Select
                  value={formData.projectId}
                  label="Link to Project"
                  onChange={(e) => setFormData(prev => ({ ...prev, projectId: e.target.value }))}
                >
                  <MenuItem value="">None</MenuItem>
                  {projects.map((project) => (
                    <MenuItem key={project.id} value={project.id}>
                      {project.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Amount"
                type="number"
                value={formData.amount}
                onChange={(e) => setFormData(prev => ({ ...prev, amount: Number(e.target.value) }))}
                InputProps={{
                  startAdornment: <InputAdornment position="start">UGX</InputAdornment>,
                }}
                required
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Expenditure"
                type="number"
                value={formData.expenditure}
                onChange={(e) => setFormData(prev => ({ ...prev, expenditure: Number(e.target.value) }))}
                InputProps={{
                  startAdornment: <InputAdornment position="start">UGX</InputAdornment>,
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Take Home"
                type="number"
                value={formData.takeHome}
                InputProps={{
                  startAdornment: <InputAdornment position="start">UGX</InputAdornment>,
                  readOnly: true,
                }}
                helperText="Calculated automatically"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Payment Type</InputLabel>
                <Select
                  value={formData.paymentType}
                  label="Payment Type"
                  onChange={(e) => setFormData(prev => ({ ...prev, paymentType: e.target.value as 'cash' | 'credit' }))}
                >
                  <MenuItem value="cash">Cash</MenuItem>
                  <MenuItem value="credit">Credit</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Balance"
                type="number"
                value={formData.balance}
                onChange={(e) => setFormData(prev => ({ ...prev, balance: Number(e.target.value) }))}
                InputProps={{
                  startAdornment: <InputAdornment position="start">UGX</InputAdornment>,
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Notes"
                multiline
                rows={3}
                value={formData.notes}
                onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button
            onClick={handleSubmit}
            variant="contained"
            disabled={!formData.agency || !formData.projectName}
          >
            {editingEntry ? 'Update' : 'Add'} Transaction
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default DailyFeed;