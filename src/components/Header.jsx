import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <>
       <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{bgcolor:"#9a6928ff"}}>
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          <Link to={"/"} style={{textDecoration:"none", color:"white",fontSize:"30px"}}> Table Track</Link>
          </Typography>
          <Button color="inherit">ABOUT</Button>
        </Toolbar>
      </AppBar>
    </Box>
    </>
  )
}

export default Header
