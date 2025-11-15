import React from 'react';
import { Box, Typography } from '@mui/material';
import { AccountBalance as FinanceIcon } from '@mui/icons-material';

const Finance: React.FC = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom fontWeight="bold" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <FinanceIcon />
        Finance
      </Typography>
      <Typography variant="body1" color="text.secondary">
        Financial management module - Coming soon!
      </Typography>
    </Box>
  );
};

export default Finance;