"use client";

import { AppBar, Toolbar, Typography, Box, Container, Link as MUILink } from "@mui/material";
import Link from "next/link";
import ThemeRegistry from "./themeRegistry";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeRegistry>
      {/* Header */}
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            AdTech Sports Demo
          </Typography>
          <Box sx={{ display: "flex", gap: 2 }}>
            <MUILink component={Link} href="/" color="inherit" underline="none">
              Home
            </MUILink>
            <MUILink component={Link} href="/about" color="inherit" underline="none">
              About
            </MUILink>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Main content */}
      <Container sx={{ py: 4, minHeight: "80vh" }}>{children}</Container>

      {/* Footer */}
      <Box sx={{ bgcolor: "grey.200", py: 2, mt: 4, textAlign: "center" }}>
        <Typography variant="body2">
          © {new Date().getFullYear()} AdTech Demo | Built with Next.js + MUI
        </Typography>
      </Box>
    </ThemeRegistry>
  );
}
