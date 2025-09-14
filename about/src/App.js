import React, { useEffect, useRef } from "react";
import { Container, Typography, Box } from "@mui/material";
import { ThemeProvider, createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#2e7d32",
    },
  },
});

const AboutApp = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    console.log("About microfrontend mounted");
    return () => {
      console.log("About microfrontend unmounted");
    };
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <Container maxWidth="md" ref={containerRef}>
        <Box sx={{ py: 8, textAlign: "center" }}>
          <Typography
            variant="h2"
            component="h1"
            gutterBottom
            color="primary"
          >
            About Us
          </Typography>

          <Typography
            variant="h6"
            component="p"
            sx={{
              color: "text.secondary",
              lineHeight: 1.8,
              fontStyle: "italic",
              mt: 4,
            }}
          >
            &ldquo;Founded in 2020, TravelZ began with a simple vision: to make travel seamless, personalized, and unforgettable. Through dedication, innovation, and a customer-first approach, we’ve grown into a trusted partner for travelers seeking exceptional experiences worldwide. Our values of integrity, excellence, and passion for exploration guide everything we do, ensuring every journey is memorable and enjoyable.&rdquo;
          </Typography>
        </Box>
      </Container>
    </ThemeProvider>
  );
};

export default AboutApp;
