import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  Stack, 
  Pagination, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow, 
  Paper 
} from '@mui/material';

const Footer = () => {
  // Sample user data
  const users = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User' },
    { id: 4, name: 'Alice Williams', email: 'alice@example.com', role: 'Manager' },
    { id: 5, name: 'Charlie Brown', email: 'charlie@example.com', role: 'User' },
    { id: 6, name: 'Eve Davis', email: 'eve@example.com', role: 'Admin' },
    { id: 7, name: 'Frank Wilson', email: 'frank@example.com', role: 'User' },
    { id: 8, name: 'Grace Taylor', email: 'grace@example.com', role: 'Manager' },
    { id: 9, name: 'Henry Martinez', email: 'henry@example.com', role: 'User' },
    { id: 10, name: 'Ivy Anderson', email: 'ivy@example.com', role: 'User' },
    { id: 11, name: 'Jack Thomas', email: 'jack@example.com', role: 'Admin' },
    { id: 12, name: 'Karen Jackson', email: 'karen@example.com', role: 'User' },
  ];

  const [page, setPage] = useState(1);
  const perPage = 3;  
  const total = users.length;
  const totalPages = Math.ceil(total / perPage);

  const handleChange = (event, value) => {
    setPage(value);
  };

  const startIndex = (page - 1) * perPage;
  const endIndex = startIndex + perPage;
  const currentUsers = users.slice(startIndex, endIndex);

  const start = total === 0 ? 0 : startIndex + 1;
  const end = Math.min(endIndex, total);

  return (
    <Box sx={{ width: '100%', p: 2, backgroundColor: 'linear-gradient(135deg, #222831 0%, #393e46 100%)', minHeight: '10vh' }}>
      <TableContainer component={Paper} sx={{ mb: 3, backgroundColor: '#343a40' }}>
        <Table sx={{ minWidth: 650 }} aria-label="user table">
          <TableHead>
            <TableRow>
              <TableCell sx={{ color: '#fff' }}><strong>ID</strong></TableCell>
              <TableCell sx={{ color: '#fff' }}><strong>Name</strong></TableCell>
              <TableCell sx={{ color: '#fff' }}><strong>Email</strong></TableCell>
              <TableCell sx={{ color: '#fff' }}><strong>Role</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {currentUsers.length > 0 ? (
              currentUsers.map(user => (
                <TableRow key={user.id} sx={{ '&:hover': { backgroundColor:  'rgba(255, 255, 255, 0.5)' } }}>
                  <TableCell sx={{ color: '#ddd' }}>{user.id}</TableCell>
                  <TableCell sx={{ color: '#ddd' }}>{user.name}</TableCell>
                  <TableCell sx={{ color: '#ddd' }}>{user.email}</TableCell>
                  <TableCell sx={{ color: '#ddd' }}>{user.role}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} align="center" sx={{ color: '#bbb' }}>
                  No users found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {total > 0 && (
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            py: 2,
            px: 3,
            background: 'linear-gradient(135deg, #222831 0%, #393e46 100%)',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.5)',
            borderRadius: '12px',
            color: '#eee',
            userSelect: 'none',
          }}
        >
          <Typography variant="body2" sx={{ color: '#242526' }}>
            Showing {start}–{end} of {total}
          </Typography>
          <Stack spacing={2}>
            <Pagination
              count={totalPages}
              page={page}
              onChange={handleChange}
              variant="outlined"
              shape="rounded"
              color="primary"
              sx={{
                '.MuiPaginationItem-root': {
                  color: '#eee',
                  borderColor: 'rgba(255, 255, 255, 0.5)',
                },
                '.MuiPaginationItem-root.Mui-selected': {
                  backgroundColor: '#00adb5',
                  color: '#222831',
                  borderColor: '#00adb5',
                },
              }}
            />
          </Stack>
        </Box>
      )}
    </Box>
  );
};

export default Footer;
