import  { useState, useMemo } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TableContainer,
  TablePagination,
  Paper,
  TextField,
  Button,
  Box,
  Stack,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export interface EmployeeListItem {
  employeeId: number;
  fullName: {
    first: string;
    middle?: string;
    last: string;
  };
  gender: string;
  mobileNo: string;
  officeEmail: string;
  departmentIds: number[];
}

export default function EmployeeTable({ employees }: { employees: EmployeeListItem[] }) {
  const navigate = useNavigate();

  const [page, setPage] = useState(0);
  const [rowsPerPage] = useState(20);

  const [search, setSearch] = useState("");

  // Filter logic
  const filteredEmployees = useMemo(() => {
    if (!search.trim()) return employees;
    return employees.filter((emp) =>
      emp.fullName.first.toLowerCase().includes(search.toLowerCase()) ||
      emp.fullName.last.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, employees]);

  return (
    <Box sx={{ mt: 4 }}>
      {/* Search bar */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h5">Employees</Typography>

        <TextField
          label="Search by name"
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </Stack>

      <Paper sx={{ width: "100%", overflow: "hidden" }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><strong>ID</strong></TableCell>
                <TableCell><strong>Name</strong></TableCell>
                <TableCell><strong>Email</strong></TableCell>
                <TableCell><strong>Mobile</strong></TableCell>
                <TableCell><strong>Gender</strong></TableCell>
                <TableCell align="right"><strong>Action</strong></TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredEmployees
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((emp) => (
                  <TableRow key={emp.employeeId} hover>
                    <TableCell>{emp.employeeId}</TableCell>
                    <TableCell>
                      {emp.fullName.first} {emp.fullName.middle || ""} {emp.fullName.last}
                    </TableCell>
                    <TableCell>{emp.officeEmail}</TableCell>
                    <TableCell>{emp.mobileNo}</TableCell>
                    <TableCell>{emp.gender}</TableCell>
                    <TableCell align="right">
                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => navigate(`/employees/${emp.employeeId}`)}
                      >
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          component="div"
          count={filteredEmployees.length}
          page={page}
          rowsPerPage={rowsPerPage}
          rowsPerPageOptions={[20]}
          onPageChange={(_, newPage) => setPage(newPage)}
        />
      </Paper>
    </Box>
  );
}
