import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { TextField, Button, Typography, Box, Card } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const checkpass = (e) => {
    e.preventDefault(); 
    if (email === "afsal5997@gmail.com" && password === "asdf") {
      navigate("/admin");
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <>
      <div id='login'
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1950&q=80')", backgroundAttachment: "fixed", backgroundSize: "cover", minHeight: "100vh", padding: "50px 0"
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', p: 2 }}>
          <Card
            sx={{ p: 4, width: 350, boxShadow: 6, borderRadius: 3, bgcolor: '#ce8e3bff'
            }}
          >
            <Typography variant="h4" align="center" gutterBottom>
              Admin Login
            </Typography>
            <Typography className='pb-3' variant="body2" color="text.secondary" align="center" gutterBottom
            >
              Sign in with your admin Gmail and password
            </Typography>

            <form onSubmit={checkpass}>
              <Box sx={{ mb: 3 }}>
                <TextField fullWidth label="Email" type="email" placeholder="admin@gmail.com" variant="outlined" value={email} onChange={(e) => setEmail(e.target.value)}
                />
              </Box>

              <Box sx={{ mb: 3 }}>
                <TextField  fullWidth  label="Password"  type="password"  placeholder="Enter password"  variant="outlined"  value={password}  onChange={(e) => setPassword(e.target.value)}
                />
              </Box>

              <Button type="submit" variant="contained" color="primary" fullWidth sx={{ py: 1.5, fontWeight: 'bold', textTransform: 'none' }}
              >
                Login
              </Button>
            </form>
          </Card>
        </Box>
      </div>
    </>
  );
}
