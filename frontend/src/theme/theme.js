import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    primary: { main: '#2563EB', light: '#60A5FA', dark: '#1D4ED8', contrastText: '#FFFFFF' },
    success: { main: '#22C55E', light: '#86EFAC', dark: '#16A34A' },
    warning: { main: '#F59E0B', light: '#FCD34D', dark: '#D97706' },
    error: { main: '#EF4444', light: '#FCA5A5', dark: '#DC2626' },
    background: { default: '#F8FAFC', paper: '#FFFFFF' },
    text: { primary: '#111827', secondary: '#6B7280' },
    divider: '#E5E7EB'
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 700, fontSize: '2rem', lineHeight: 1.3 },
    h2: { fontWeight: 600, fontSize: '1.5rem', lineHeight: 1.35 },
    h3: { fontWeight: 600, fontSize: '1.25rem', lineHeight: 1.4 },
    h4: { fontWeight: 600, fontSize: '1.125rem', lineHeight: 1.4 },
    h5: { fontWeight: 600, fontSize: '1rem', lineHeight: 1.5 },
    h6: { fontWeight: 500, fontSize: '0.9375rem', lineHeight: 1.5 },
    subtitle1: { fontWeight: 600, fontSize: '0.9375rem', lineHeight: 1.5 },
    subtitle2: { fontWeight: 500, fontSize: '0.8125rem', lineHeight: 1.5 },
    body1: { fontSize: '0.9375rem', lineHeight: 1.6 },
    body2: { fontSize: '0.8125rem', lineHeight: 1.6 },
    caption: { fontSize: '0.75rem', lineHeight: 1.5 },
    button: { fontSize: '0.9375rem', fontWeight: 500, textTransform: 'none' }
  },
  shape: { borderRadius: 12 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { scrollbarWidth: 'thin', scrollbarColor: '#E5E7EB transparent' },
        '#root': { minHeight: '100vh' }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.03), 0 1px 3px 0 rgb(0 0 0 / 0.04)',
          border: '1px solid #E5E7EB',
          transition: 'box-shadow 250ms ease, border-color 200ms ease, transform 150ms ease',
          '&:hover': {
            boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.06), 0 4px 6px -4px rgb(0 0 0 / 0.04)',
            borderColor: '#D1D5DB'
          }
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none', fontWeight: 500, borderRadius: 10,
          padding: '8px 18px', fontSize: '0.9375rem',
          transition: 'all 150ms ease'
        },
        contained: {
          boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
          '&:hover': { boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }
        },
        outlined: { '&:hover': { bgcolor: '#F8FAFC' } },
        sizeLarge: { padding: '12px 24px', fontSize: '1rem' }
      }
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 10, fontSize: '0.9375rem',
            '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#2563EB' },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderWidth: 2 }
          },
          '& .MuiInputLabel-root': { fontSize: '0.9375rem' },
          '& .MuiFormHelperText-root': { fontSize: '0.75rem', marginTop: 4 }
        }
      }
    },
    MuiTableContainer: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          '& .MuiTableHead-root': {
            position: 'sticky',
            top: 0,
            zIndex: 2
          }
        }
      }
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          padding: '12px 16px', borderBottom: '1px solid #E5E7EB', fontSize: '0.875rem'
        },
        head: {
          fontWeight: 600, color: '#6B7280', backgroundColor: '#F9FAFB',
          fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em'
        }
      }
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          transition: 'background-color 150ms ease',
          '&:hover': { backgroundColor: '#F9FAFB' },
          '&:last-child td': { borderBottom: 'none' }
        }
      }
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 500, fontSize: '0.75rem', borderRadius: 8 },
        sizeSmall: { fontSize: '0.6875rem', borderRadius: 6 }
      }
    },
    MuiDrawer: {
      styleOverrides: { paper: { borderRight: '1px solid #E5E7EB', backgroundColor: '#FFFFFF' } }
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: 'none', borderBottom: '1px solid #E5E7EB', backdropFilter: 'blur(12px)',
          backgroundColor: 'rgba(255,255,255,0.85)'
        }
      }
    },
    MuiPaper: {
      styleOverrides: { root: { backgroundImage: 'none' } }
    },
    MuiMenu: {
      styleOverrides: {
        paper: { borderRadius: 12, boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.08), 0 4px 6px -4px rgb(0 0 0 / 0.04)' }
      }
    },
    MuiDialog: {
      styleOverrides: {
        paper: { borderRadius: 16, boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }
      }
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: { borderRadius: 8, padding: '6px 12px', fontSize: '0.75rem' }
      }
    },
    MuiAlert: {
      styleOverrides: {
        root: { borderRadius: 12, padding: '10px 16px' }
      }
    },
    MuiAvatar: {
      styleOverrides: {
        root: { fontWeight: 600, fontSize: '0.875rem' }
      }
    },
    MuiTablePagination: {
      styleOverrides: {
        root: { borderTop: '1px solid #E5E7EB' }
      }
    },
    MuiOutlinedInput: {
      styleOverrides: {
        notchedOutline: { borderColor: '#E5E7EB' }
      }
    }
  }
});
