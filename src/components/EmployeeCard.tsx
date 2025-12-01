import {
  Box,
  Stack,
  Typography,
  Paper,
  Button,
  Avatar,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export interface EmployeeCardProps {
  employeeId: number;
  fullName: {
    first: string;
    middle?: string;
    last: string;
  };
  gender: string;
  officeEmail: string;
  mobileNo: string;
  profilePic?: string | null;
}

export default function EmployeeCard({
  employeeId,
  fullName,
  gender,
  officeEmail,
  mobileNo,
  profilePic,
}: EmployeeCardProps) {
  
  const navigate = useNavigate();

  return (
    <Paper
      elevation={3}
      sx={{
        p: 2,
        borderRadius: 2,
        width: "100%",
        cursor: "pointer",
        transition: "0.3s",
        "&:hover": { boxShadow: 6, transform: "translateY(-3px)" },
      }}
      onClick={() => navigate(`/employees/${employeeId}`)}
    >
      <Stack direction="row" spacing={2} alignItems="center">
        {/* Avatar */}
        <Avatar
          src={profilePic || undefined}
          sx={{ width: 60, height: 60, bgcolor: "#1976d2" }}
        >
          {fullName.first[0]}
        </Avatar>

        {/* Employee Info */}
        <Box flex={1}>
          <Typography variant="h6">
            {fullName.first} {fullName.middle || ""} {fullName.last}
          </Typography>

          <Typography variant="body2" color="text.secondary">
            {officeEmail}
          </Typography>

          <Typography variant="body2" color="text.secondary">
            {mobileNo}
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Gender: {gender}
          </Typography>
        </Box>

        <Button
          variant="outlined"
          size="small"
          onClick={(e) => {
            e.stopPropagation(); // prevent card click navigation
            navigate(`/employees/${employeeId}`);
          }}
        >
          View
        </Button>
      </Stack>
    </Paper>
  );
}
