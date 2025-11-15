import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline, Box } from '@mui/material';
// import { LocalizationProvider } from '@mui/x-date-pickers';
// import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';

// Context Providers
import { AuthProvider } from './context/AuthContext';
import { BusinessDataProvider } from './context/BusinessDataContext';

// Components
import Navigation from './components/Navigation/Navigation';
import ProtectedRoute from './components/Auth/ProtectedRoute';

// Pages
import Login from './pages/Auth/Login';
import Dashboard from './pages/Dashboard/Dashboard';
import DailyFeed from './pages/DailyFeed/DailyFeed';
import TrueDailyFeed from './pages/DailyFeed/TrueDailyFeed';
import Projects from './pages/Projects/Projects';
import ProjectDetails from './pages/Projects/ProjectDetails';
import ExecutionStatements from './pages/ExecutionStatements/ExecutionStatements';
import DeliveryReport from './pages/DeliveryReport/DeliveryReport';
import Finance from './pages/Finance/Finance';
import Clients from './pages/Clients/Clients';
import Staff from './pages/Staff/Staff';
import Equipment from './pages/Equipment/Equipment';
import Reports from './pages/Reports/Reports';
import Settings from './pages/Settings/Settings';

// Theme configuration
const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
      light: '#42a5f5',
      dark: '#1565c0',
    },
    secondary: {
      main: '#dc004e',
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 600,
    },
    h5: {
      fontWeight: 600,
    },
    h6: {
      fontWeight: 600,
    },
  },
  components: {
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: '#1a1a1a',
          color: '#ffffff',
        },
      },
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {/* <LocalizationProvider dateAdapter={AdapterDateFns}> */}
        <AuthProvider>
          <BusinessDataProvider>
            <Router>
              <Box sx={{ display: 'flex' }}>
                <Routes>
                  {/* Public routes */}
                  <Route path="/login" element={<Login />} />
                  
                  {/* Protected routes with navigation */}
                  <Route
                    path="/*"
                    element={
                      <ProtectedRoute>
                        <>
                          <Navigation />
                          <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8 }}>
                            <Routes>
                              <Route path="/" element={<Navigate to="/dashboard" replace />} />
                              <Route path="/dashboard" element={<Dashboard />} />
                              <Route path="/daily-feed-activity" element={<TrueDailyFeed />} />
                              <Route path="/daily-feed" element={<DailyFeed />} />
                              <Route path="/projects" element={<Projects />} />
                              <Route path="/projects/:id" element={<ProjectDetails />} />
                              <Route path="/execution-statements" element={<ExecutionStatements />} />
                              <Route path="/delivery-report" element={<DeliveryReport />} />
                              <Route path="/finance" element={<Finance />} />
                              <Route path="/clients" element={<Clients />} />
                              <Route path="/staff" element={<Staff />} />
                              <Route path="/equipment" element={<Equipment />} />
                              <Route path="/reports" element={<Reports />} />
                              <Route path="/settings" element={<Settings />} />
                            </Routes>
                          </Box>
                        </>
                      </ProtectedRoute>
                    }
                  />
                </Routes>
              </Box>
            </Router>
          </BusinessDataProvider>
        </AuthProvider>
      {/* </LocalizationProvider> */}
    </ThemeProvider>
  );
}

export default App;