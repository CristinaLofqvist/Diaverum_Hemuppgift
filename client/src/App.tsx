import axios from 'axios';
import { useEffect, useState } from 'react';
import { Alert, Box, Typography } from '@mui/material';
import backgroundImage from './assets/andrea-ferrario-clouds.jpg';
import ReadingRuler from './ReadingRuler';
import { SearchField } from './Components/Searchfield';
import type { LabResult } from './lib/types/result';
import { Button, Stack } from '@mui/material';
import { NavLink, Outlet } from 'react-router';

const navButtonSx = {
  color: '#000',
  fontWeight: 600,
  border: '2px solid transparent',
  transition: 'background-color 0.2s, color 0.2s, border-color 0.2s',
  '&:hover': {
    backgroundColor: '#000',
    color: '#fff',
  },
  '&.active': {
    borderColor: '#000',
  },
  '&:focus-visible': {
    outline: '2px solid #000',
    outlineOffset: 2,
  },
};

function App() {
  const [labResults, setLabResults] = useState<LabResult[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get<LabResult[]>('/api/labresults')
      .then((response) => setLabResults(response.data))
      .catch(() =>
        setError('Could not load lab results. Check that the API is running.'),
      )
      .finally(() => setLoading(false));
  }, []);
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredResults = labResults.filter((result) =>
    result.patientId.toLowerCase().includes(normalizedQuery),
  );

  return (
    <Box
      component="main"
      sx={{
        width: '100%',
        position: 'relative',
        minWidth: 0,
        minHeight: '100svh',
        px: 2,
        pb: 4,
        boxSizing: 'border-box',
        backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2)), url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <ReadingRuler />
      <Box
        component="header"
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr auto 1fr' },
          alignItems: 'center',
          gap: 2,
          pt: 5,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            order: { xs: 2, md: 1 },
          }}
        >
          <Stack direction="row" spacing={2} component="nav" sx={{ mb: 1 }}>
            <Button component={NavLink} to="/" end sx={navButtonSx}>
              Table
            </Button>
            <Button component={NavLink} to="/carousel" sx={navButtonSx}>
              Carousel
            </Button>
          </Stack>
          <SearchField
            value={searchQuery}
            onChange={(query) => setSearchQuery(query)}
          />
        </Box>

        <Typography variant="h1" sx={{ order: { xs: 1, md: 2 } }}>
          Lab Results
        </Typography>
      </Box>
      {error && <Alert severity="error">{error}</Alert>}
      {loading && <Typography role="status">Loading lab results...</Typography>}
      {!loading && !error && labResults.length === 0 && (
        <Typography>No lab results found.</Typography>
      )}
      {!loading &&
        !error &&
        labResults.length > 0 &&
        filteredResults.length === 0 && (
          <Typography role="status">
            No results match this patient ID.
          </Typography>
        )}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          mt: 2,
        }}
      >
        <Outlet
          context={{ results: filteredResults, query: normalizedQuery }}
        />
      </Box>
    </Box>
  );
}

export default App;
