import React from 'react';
import { Box, Typography } from '@mui/material';
import { Settings as SettingsIcon } from '@mui/icons-material';

const Settings: React.FC = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom fontWeight="bold" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <SettingsIcon />
        Settings
      </Typography>
      <Typography variant="body1" color="text.secondary">
        System settings and customization - Coming soon!
      </Typography>
    </Box>
  );
};

export default Settings;