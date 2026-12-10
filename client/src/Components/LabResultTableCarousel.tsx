import { useState, useRef, type KeyboardEvent } from 'react';
import { Box, Card, CardContent, IconButton, Typography } from '@mui/material';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import type { LabResult } from '../lib/types/result';
import { columns } from '../lib/labResultColums';

interface LabResultTableCarouselProps {
  results: LabResult[];
}

const focusSx = {
  '&:focus-visible': { outline: '3px solid #000', outlineOffset: 2 },
};

export function LabResultTableCarousel({
  results,
}: LabResultTableCarouselProps) {
  const [index, setIndex] = useState(0);
  const prevButtonRef = useRef<HTMLButtonElement>(null);
  const nextButtonRef = useRef<HTMLButtonElement>(null);

  if (results.length === 0) return null;

  const lastIndex = results.length - 1;
  const current = Math.min(index, lastIndex);
  const result = results[current];

  const goPrev = () => {
    const prev = Math.max(current - 1, 0);
    setIndex(prev);
    if (prev === 0 && document.activeElement === prevButtonRef.current) {
      nextButtonRef.current?.focus();
    }
  };

  const goNext = () => {
    const next = Math.min(current + 1, lastIndex);
    setIndex(next);
    if (
      next === lastIndex &&
      document.activeElement === nextButtonRef.current
    ) {
      prevButtonRef.current?.focus();
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    }
  };
  return (
    <Box
      role="region"
      aria-roledescription="carousel"
      aria-label="Lab results"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        justifyContent: 'center',
        alignSelf: 'center',
        ...focusSx,
      }}
    >
      <IconButton
        aria-label="Previous result"
        onClick={goPrev}
        disabled={current === 0}
        ref={prevButtonRef}
        sx={focusSx}
      >
        <ArrowBackIosNewIcon />
      </IconButton>

      <Card sx={{ width: 800, maxWidth: '100%' }}>
        <Box
          sx={{
            backgroundColor: '#000',
            color: '#fff',
            px: 3,
            py: 1.5,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Typography variant="h5" component="h2" sx={{ fontWeight: 700 }}>
            Patient ID: {result.patientId}
          </Typography>
          <Typography variant="body2" aria-live="polite">
            {current + 1} / {results.length}
          </Typography>
        </Box>
        <CardContent>
          {columns
            .filter((column) => column.key !== 'patientId')
            .map((column) => (
              <Box
                key={column.key}
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  m: 1,
                  py: 0.5,
                  textAlign: 'left',
                  backgroundColor: '#f5f5f5',
                  borderBottom: 1,
                  borderColor: 'divider',
                  '&:last-of-type': { borderBottom: 0 },
                }}
              >
                <Typography sx={{ fontWeight: 700, m: 1, pl: 1 }}>
                  {column.label}
                </Typography>
                <Typography sx={{ pr: 4 }}>{result[column.key]}</Typography>
              </Box>
            ))}
        </CardContent>
      </Card>

      <IconButton
        aria-label="Next result"
        onClick={goNext}
        disabled={current === lastIndex}
        ref={nextButtonRef}
        sx={focusSx}
      >
        <ArrowForwardIosIcon />
      </IconButton>
    </Box>
  );
}
