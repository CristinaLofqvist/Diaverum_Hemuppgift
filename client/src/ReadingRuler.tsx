import { useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import { Box } from '@mui/material';
import DragHandleIcon from '@mui/icons-material/DragHandle';

const handleHeight = 28;

function ReadingRuler() {
  const [position, setPosition] = useState(0);
  const rulerRef = useRef<HTMLDivElement>(null);
  const grabOffset = useRef(0);

  function moveRuler(clientY: number) {
    const container = rulerRef.current?.parentElement;
    if (!container) return;

    const bounds = container.getBoundingClientRect();
    const availableHeight = Math.max(bounds.height - handleHeight, 1);
    const nextPosition = ((clientY - bounds.top - grabOffset.current) / availableHeight) * 100;
    setPosition(Math.max(0, Math.min(100, nextPosition)));
  }

  function onPointerDown(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    grabOffset.current = event.clientY - event.currentTarget.getBoundingClientRect().top;
    event.currentTarget.setPointerCapture(event.pointerId);
    event.preventDefault();
  }

  function onPointerMove(event: PointerEvent<HTMLButtonElement>) {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      moveRuler(event.clientY);
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    let nextPosition = position;
    switch (event.key) {
      case 'ArrowUp':
      case 'ArrowLeft':
        nextPosition -= 1;
        break;
      case 'ArrowDown':
      case 'ArrowRight':
        nextPosition += 1;
        break;
      case 'PageUp':
        nextPosition -= 10;
        break;
      case 'PageDown':
        nextPosition += 10;
        break;
      case 'Home':
        nextPosition = 0;
        break;
      case 'End':
        nextPosition = 100;
        break;
      default:
        return;
    }
    event.preventDefault();
    setPosition(Math.max(0, Math.min(100, nextPosition)));
  }

  return (
    <Box
      ref={rulerRef}
      sx={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: `calc(${position}% - ${(handleHeight * position) / 100}px)`,
        height: handleHeight,
        zIndex: 2,
        pointerEvents: 'none',
      }}
    >
      <Box sx={{ height: 3, backgroundColor: '#000' }} />
      <Box
        component="button"
        type="button"
        role="slider"
        aria-label="Reading ruler position"
        aria-orientation="vertical"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        aria-valuetext={`${Math.round(position)}% down the page`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onKeyDown={onKeyDown}
        sx={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 48,
          height: handleHeight,
          border: 0,
          borderRadius: '0 0 4px 4px',
          backgroundColor: '#000',
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'ns-resize',
          touchAction: 'none',
          pointerEvents: 'auto',
          '&:focus-visible': { outline: '3px solid #1976d2', outlineOffset: 2 },
        }}
      >
        <DragHandleIcon aria-hidden="true" fontSize="small" />
      </Box>
    </Box>
  );
}

export default ReadingRuler;
