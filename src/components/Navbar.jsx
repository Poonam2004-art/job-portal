import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

export default function Navbar() {

  return (
    <AppBar position="static" sx={{background:"#2e7d32"}}>

      <Toolbar>

        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          JobPortal
        </Typography>

        <Button color="inherit" component={Link} to="/">
          Home
        </Button>

        <Button color="inherit" component={Link} to="/jobs">
          Jobs
        </Button>

        <Button color="inherit" component={Link} to="/postjob">
          Post Job
        </Button>

        
      </Toolbar>

    </AppBar>
  );
}