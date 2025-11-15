import React from 'react';
import { Box, Typography } from '@mui/material';
import { CameraAlt as EquipmentIcon } from '@mui/icons-material';

const Equipment: React.FC = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom fontWeight="bold" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <EquipmentIcon />
        Equipment
      </Typography>
      <Typography variant="body1" color="text.secondary">
        Equipment management and tracking - Coming soon!
      </Typography>
    </Box>
  );
};

export default Equipment;