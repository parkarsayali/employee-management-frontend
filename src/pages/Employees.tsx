import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Pagination,
} from "@mui/material";
import { useQuery } from "@apollo/client";
import { useNavigate } from "react-router-dom";
import { GET_EMPLOYEE } from "../graphql/employeeQueries";

export default function Employees() {
  const navigate = useNavigate();

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const { data, loading, error } = useQuery(GET_EMPLOYEE, {
    variables: {
      page,
      limit: 20,
      search,
    },
    fetchPolicy: "cache-and-network",
  });

  if (loading) return <Typography p={4}>Loading...</Typography>;
  if (error) return <Typography p={4}>Error: {error.message}</Typography>;

  const employees = data?.getEmployees?.employees || [];
  const totalCount = data?.getEmployees?.totalCount || 0;

  return (
    <Box p={4}>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        Employees
      </Typography>

      <Box mb={3} maxWidth={300}>
        <TextField
          fullWidth
          label="Search by name"
          onChange={(e) => setSearch(e.target.value)}
        />
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>Name</strong></TableCell>
              <TableCell><strong>Email</strong></TableCell>
              <TableCell><strong>Departments</strong></TableCell>
              <TableCell><strong>Branches</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {employees.map((emp: any) => (
              <TableRow
                key={emp._id}
                hover
                sx={{ cursor: "pointer" }}
                onClick={() => navigate(`/employees/${emp._id}`)}
              >
                <TableCell>
                  {emp.fullName.first} {emp.fullName.last}
                </TableCell>
                <TableCell>{emp.officeEmail}</TableCell>
                <TableCell>{emp.departmentIds?.join(", ")}</TableCell>
                <TableCell>{emp.branchOfficeIds?.join(", ")}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Box mt={3} display="flex" justifyContent="center">
        <Pagination
          page={page}
          count={Math.ceil(totalCount / 20)}
          onChange={(e, value) => setPage(value)}
        />
      </Box>
    </Box>
  );
}
