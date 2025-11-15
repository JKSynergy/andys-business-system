import React from 'react';
import { Box, Typography } from '@mui/material';
import { People as PeopleIcon } from '@mui/icons-material';

const Clients: React.FC = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom fontWeight="bold" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <PeopleIcon />
        Clients
      </Typography>
      <Typography variant="body1" color="text.secondary">
        Client relationship management (CRM) - Coming soon!
      </Typography>
    </Box>
  );
};

export default Clients;