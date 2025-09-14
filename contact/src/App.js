import React from "react";
import { Container, Typography, Box, TextField, Button } from "@mui/material";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { useFormik } from "formik";
import * as Yup from "yup";

const theme = createTheme({
  palette: {
    primary: {
      main: "#00A352",
    },
  },
});

const ContactApp = () => {
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      phone: "",
      destination: "",
      message: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      phone: Yup.string()
        .matches(/^[0-9]{10}$/, "Phone must be 10 digits")
        .required("Phone is required"),
      destination: Yup.string().required("Destination is required"),
      message: Yup.string().required("Message is required"),
    }),
    onSubmit: (values) => {
      console.log("Form Data:", values);
      alert("Form Submitted Successfully ✅");
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <Container maxWidth="md">
        <Box sx={{ textAlign: "center" }}>
          <Typography
            variant="h3"
            component="h1"
            gutterBottom
            color="primary"
          >
            Contact Us
          </Typography>
          <Typography
  variant="h6"
  component="p"
  sx={{ color: "text.secondary" }}
  mb={1}
>
Plan your amazing dream trip with us!</Typography>

        </Box>

        <Box sx={{ maxWidth: 500, mx: "auto", p: 2, boxShadow: 3, borderRadius: 2 }}>
          <form onSubmit={formik.handleSubmit}>
            <TextField
              fullWidth
              size="small"
              margin="dense"
              label="Name"
              name="name"
              value={formik.values.name}
              onChange={formik.handleChange}
              error={formik.touched.name && Boolean(formik.errors.name)}
              helperText={formik.touched.name && formik.errors.name}
            />

            <TextField
              fullWidth
              size="small"
              margin="dense"
              label="Email"
              name="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              error={formik.touched.email && Boolean(formik.errors.email)}
              helperText={formik.touched.email && formik.errors.email}
            />

            <TextField
              fullWidth
              size="small"
              margin="dense"
              label="Phone"
              name="phone"
              value={formik.values.phone}
              onChange={formik.handleChange}
              error={formik.touched.phone && Boolean(formik.errors.phone)}
              helperText={formik.touched.phone && formik.errors.phone}
            />

            <TextField
              fullWidth
              size="small"
              margin="dense"
              label="Destination"
              name="destination"
              value={formik.values.destination}
              onChange={formik.handleChange}
              error={formik.touched.destination && Boolean(formik.errors.destination)}
              helperText={formik.touched.destination && formik.errors.destination}
            />

            <TextField
              fullWidth
              size="small"
              margin="dense"
              label="Message"
              name="message"
              multiline
              rows={3}
              value={formik.values.message}
              onChange={formik.handleChange}
              error={formik.touched.message && Boolean(formik.errors.message)}
              helperText={formik.touched.message && formik.errors.message}
            />

            <Box sx={{ textAlign: "center", mt: 2 }}>
              <Button type="submit" variant="contained" color="success" size="small">
                Submit
              </Button>
            </Box>
          </form>
        </Box>
      </Container>
    </ThemeProvider>
  );
};

export default ContactApp;
