import React from "react";
import { Box, Container, Typography, Paper } from "@mui/material";

const Footer = () => {
  return (
    <Paper
      sx={{
        marginTop: "auto",
        padding: 3,
        backgroundColor: (theme) => theme.palette.primary.main,
        color: "white",
      }}
      component="footer"
      square
      variant="outlined"
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Typography variant="body2">
            © 2025 TravelZ. Explore everything.
          </Typography>
        </Box>
      </Container>
    </Paper>
  );
};

export default Footer;