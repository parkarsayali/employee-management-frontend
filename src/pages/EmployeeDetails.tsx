import React from "react";
import { useQuery } from "@apollo/client";
import { useParams, useNavigate } from "react-router-dom";

import {
  Box,
  Stack,
  Typography,
  Card,
  CardContent,
  Divider,
  Button,
} from "@mui/material";
import { GET_EMPLOYEE } from "../graphql/employeeQueries";

export default function EmployeeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data, loading, error } = useQuery(GET_EMPLOYEE, {
    variables: { id },
    skip: !id,
  });

  if (loading)
    return (
      <Box sx={{ p: 4 }}>
        <Typography>Loading employee details...</Typography>
      </Box>
    );

  if (error)
    return (
      <Box sx={{ p: 4 }}>
        <Typography color="error">Error loading employee</Typography>
      </Box>
    );

  const employee = data?.employee;
  if (!employee)
    return (
      <Box sx={{ p: 4 }}>
        <Typography>No employee found.</Typography>
      </Box>
    );

  return (
    <Box sx={{ p: 4 }}>
      <Button variant="outlined" onClick={() => navigate(-1)}>
        ← Back
      </Button>

      <Typography variant="h4" sx={{ mt: 3, mb: 2 }}>
        Employee Details
      </Typography>

      <Card sx={{ p: 2 }}>
        <CardContent>
          <Stack spacing={2}>
            <Row label="Name" value={`${employee.fullName?.first} ${employee.fullName?.middle || ""} ${employee.fullName?.last}`} />
            <Row label="Email" value={employee.officeEmail} />
            <Row label="Gender" value={employee.gender} />
            <Row label="Mobile" value={employee.mobileNo} />
            <Row label="Alternate Mobile" value={employee.altMobileNo} />
            <Row label="DOB" value={employee.dob} />
            <Row label="Marital Status" value={employee.maritalStatus} />

            <Divider />

            <Row label="PAN" value={employee.pancardNo} />
            <Row label="Aadhar" value={employee.aadharcardNo} />
            <Row label="Blood Group" value={employee.bloodGroup} />

            <Divider />

            <Row label="Permanent Address" value={employee.permanentAddress} />
            <Row label="Current Address" value={employee.currentAddress} />

            <Divider />

            <Row label="Company ID" value={employee.companyId} />
            <Row label="Branch Offices" value={employee.branchOfficeIds?.join(", ")} />
            <Row label="Departments" value={employee.departmentIds?.join(", ")} />
            <Row label="Designation" value={employee.designationId} />
            <Row label="Manager Employee No." value={employee.managerEmployeeNo} />
            <Row label="Status" value={employee.employeeStatus} />
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}

const Row = ({ label, value }: { label: string; value: any }) => (
  <Stack>
    <Typography sx={{ fontSize: 13, color: "gray" }}>{label}</Typography>
    <Typography sx={{ fontSize: 16 }}>{value || "-"}</Typography>
  </Stack>
);
