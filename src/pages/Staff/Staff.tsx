import React from 'react';
import { Box, Typography } from '@mui/material';
import { Group as GroupIcon } from '@mui/icons-material';

const Staff: React.FC = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom fontWeight="bold" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <GroupIcon />
        Staff
      </Typography>
      <Typography variant="body1" color="text.secondary">
        Staff and team management module - Coming soon!
      </Typography>
    </Box>
  );
};

export default Staff;