import InputAdornment from '@mui/material/InputAdornment';
import SearchIcon from '@mui/icons-material/Search';
import TextField from '@mui/material/TextField';

interface SearchFieldProps {
  value: string;
  onChange: (value: string) => void;
}

export const SearchField = ({ value, onChange }: SearchFieldProps) => (
  <TextField
    sx={{ backgroundColor: '#fff', mb: 2 }}
    id="search-bar"
    type="search"
    value={value}
    onChange={(event) => onChange(event.target.value)}
    placeholder="Filter by patient ID"
    variant="outlined"
    size="small"
    slotProps={{
      htmlInput: { 'aria-label': 'Filter by patient ID' },
      input: {
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon />
          </InputAdornment>
        ),
      },
    }}
  />
);
