import React from 'react';
import { Box, Typography } from '@mui/material';
import { Work as WorkIcon } from '@mui/icons-material';

const Projects: React.FC = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom fontWeight="bold" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <WorkIcon />
        Projects
      </Typography>
      <Typography variant="body1" color="text.secondary">
        Project management module - Coming soon!
      </Typography>
    </Box>
  );
};

export default Projects;