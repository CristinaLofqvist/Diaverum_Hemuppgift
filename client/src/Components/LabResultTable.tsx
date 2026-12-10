import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import type { LabResult } from '../lib/types/result';
import { columns } from '../lib/labResultColums';

interface LabResultTableProps {
  results: LabResult[];
}

export function LabResultTable({ results }: LabResultTableProps) {
  return (
    <>
      <TableContainer
        component={Paper}
        tabIndex={0}
        role="region"
        aria-label="Lab results table"
        sx={{
          pt: 5,
          '&:focus-visible': { outline: '3px solid #000', outlineOffset: 2 },
        }}
      >
        <Table size="small" aria-label="Lab results" stickyHeader>
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column.key}
                  scope="col"
                  sx={{
                    whiteSpace: 'nowrap',
                    fontWeight: 700,
                  }}
                >
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {results.map((result, index) => (
              <TableRow key={`${result.barcode}-${result.testCode}-${index}`}>
                {columns.map((column) => (
                  <TableCell key={column.key} align="right">
                    {result[column.key]}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Typography variant="body2" sx={{ mt: 2 }}>
        Number of results: {results.length}
      </Typography>
    </>
  );
}
