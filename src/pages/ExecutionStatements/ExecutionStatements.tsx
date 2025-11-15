import React from 'react';
import { Box, Typography } from '@mui/material';
import { Receipt as ReceiptIcon } from '@mui/icons-material';

const ExecutionStatements: React.FC = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom fontWeight="bold" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <ReceiptIcon />
        Execution Statements
      </Typography>
      <Typography variant="body1" color="text.secondary">
        Project financial breakdown module - Coming soon!
      </Typography>
    </Box>
  );
};

export default ExecutionStatements;