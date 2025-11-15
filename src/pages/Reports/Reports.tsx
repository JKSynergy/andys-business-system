import React from 'react';
import { Box, Typography } from '@mui/material';
import { Assessment as ReportsIcon } from '@mui/icons-material';

const Reports: React.FC = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom fontWeight="bold" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <ReportsIcon />
        Reports & Analytics
      </Typography>
      <Typography variant="body1" color="text.secondary">
        Business reports and analytics - Coming soon!
      </Typography>
    </Box>
  );
};

export default Reports;