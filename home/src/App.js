import React, { useEffect, useRef } from "react";
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Box,
  Paper,
} from "@mui/material";
import { ThemeProvider, createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#00A352",
    },
  },
});

const HomeApp = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    console.log("Home microfrontend mounted");
    
    return () => {
      console.log("Home microfrontend unmounted");
    };
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <Container maxWidth="lg" ref={containerRef}>
        <Box sx={{ py: 4 }}>
          <Typography
            variant="h2"
            component="h1"
            gutterBottom
            align="center"
            sx={{color : "#00A352"}}
          >
            Welcome to Our TravelZ
          </Typography>
          <Typography
            variant="h5"
            component="p"
            gutterBottom
            align="center"
            sx={{ mb: 6, color: "text.secondary" }}
          >
           " Discover amazing destinations, seamless travel experiences, and personalized services to make your journeys unforgettable, comfortable, and stress-free every time. "
          </Typography>

<Grid container spacing={4}>
  <Grid item xs={12} md={4}>
    <Card elevation={3} sx={{ height: "100%" }}>
      <CardContent sx={{ textAlign: "center" }}>
        <Typography variant="h5" component="h2" gutterBottom>
          Personalized Trips
        </Typography>
        <Typography color="text.secondary">
TravelZ creates personalized journeys, matching your preferences and destinations
</Typography>
      </CardContent>
      <CardActions sx={{ justifyContent: "center",marginBottom:'30px'}}>
        <Button size="small" variant="contained" sx={{backgroundColor:'#00A352'}}>
          Learn More
        </Button>
      </CardActions>
    </Card>
  </Grid>

  <Grid item xs={12} md={4}>
    <Card elevation={3} sx={{ height: "100%" }}>
      <CardContent sx={{ textAlign: "center" }}>
        <Typography variant="h5" component="h2" gutterBottom>
          Best Deals & Offers
        </Typography>
        <Typography color="text.secondary">
          Enjoy exclusive discounts on flights, hotels, and tours, making every trip budget-friendly.
        </Typography>
      </CardContent>
      <CardActions sx={{ justifyContent: "center",marginBottom:'30px' }}>
        <Button size="small" variant="contained" sx={{backgroundColor:'#00A352'}}>
          Learn More
        </Button>
      </CardActions>
    </Card>
  </Grid>

  <Grid item xs={12} md={4}>
    <Card elevation={3} sx={{ height: "100%" }}>
      <CardContent sx={{ textAlign: "center" }}>
        <Typography variant="h5" component="h2" gutterBottom>
          Expert Guidance
        </Typography>
        <Typography color="text.secondary">
          Our travel experts guide you every step, ensuring smooth and memorable adventures.
        </Typography>
      </CardContent>
      <CardActions sx={{ justifyContent: "center",marginBottom:'30px' }}>
        <Button size="small" variant="contained" sx={{backgroundColor:'#00A352'}}>
          Learn More
        </Button>
      </CardActions>
    </Card>
  </Grid>
</Grid>


        </Box>
      </Container>
    </ThemeProvider>
  );
};

export default HomeApp;