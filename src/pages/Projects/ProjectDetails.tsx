import React from 'react';
import { Box, Typography } from '@mui/material';
import { useParams } from 'react-router-dom';

const ProjectDetails: React.FC = () => {
  const { id } = useParams();
  
  return (
    <Box>
      <Typography variant="h4" gutterBottom fontWeight="bold">
        Project Details
      </Typography>
      <Typography variant="body1" color="text.secondary">
        Project ID: {id} - Details view coming soon!
      </Typography>
    </Box>
  );
};

export default ProjectDetails;