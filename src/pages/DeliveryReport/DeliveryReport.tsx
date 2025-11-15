import React from 'react';
import { Box, Typography } from '@mui/material';
import { LocalShipping as DeliveryIcon } from '@mui/icons-material';

const DeliveryReport: React.FC = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom fontWeight="bold" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <DeliveryIcon />
        Delivery Report
      </Typography>
      <Typography variant="body1" color="text.secondary">
        Deliverables tracking module - Coming soon!
      </Typography>
    </Box>
  );
};

export default DeliveryReport;