"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Divider,
  Alert,
  IconButton,
  InputAdornment,
} from "@mui/material";
import {
  Visibility,
  VisibilityOff,
  Google,
  CalendarMonth,
} from "@mui/icons-material";
import { useAuth } from "@/contexts/AuthContext";

export default function LoginPage() {
  const { signIn, signInWithGoogle } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await signIn(email, password);
      router.push("/calendar");
    } catch {
      setError("Invalid email or password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setError("");
    try {
      await signInWithGoogle();
      router.push("/calendar");
    } catch {
      setError("Google sign-in failed. Please try again.");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "background.default",
        background:
          "radial-gradient(ellipse at 30% 50%, rgba(124, 92, 252, 0.08) 0%, transparent 60%), radial-gradient(ellipse at 70% 20%, rgba(79, 195, 247, 0.06) 0%, transparent 50%), #0F1629",
        p: 2,
      }}
    >
      <Box sx={{ width: "100%", maxWidth: 420 }}>
        {/* Logo */}
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 56,
              height: 56,
              borderRadius: "16px",
              background: "linear-gradient(135deg, #7C5CFC, #9B80FF)",
              boxShadow: "0 8px 32px rgba(124, 92, 252, 0.4)",
              mb: 2,
            }}
          >
            <CalendarMonth sx={{ fontSize: 28, color: "white" }} />
          </Box>
          <Typography
            variant="h4"
            color="text.primary"
            sx={{ fontWeight: 700 }}
          >
            PlanFlow
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Sign in to your workspace
          </Typography>
        </Box>

        <Card>
          <CardContent sx={{ p: 3 }}>
            {error && (
              <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
                {error}
              </Alert>
            )}

            <Box
              component="form"
              onSubmit={handleSubmit}
              sx={{ display: "flex", flexDirection: "column", gap: 2 }}
            >
              <TextField
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                fullWidth
                autoComplete="email"
              />
              <TextField
                label="Password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                fullWidth
                autoComplete="current-password"
                slotProps={{
                  input: {
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPassword(!showPassword)}
                          edge="end"
                          size="small"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  },
                }}
              />
              <Button
                type="submit"
                variant="contained"
                fullWidth
                disabled={loading}
                sx={{ mt: 1, py: 1.5 }}
              >
                {loading ? "Signing in…" : "Sign In"}
              </Button>
            </Box>

            <Divider
              sx={{ my: 2.5, color: "text.secondary", fontSize: "0.8rem" }}
            >
              or continue with
            </Divider>

            <Button
              variant="outlined"
              fullWidth
              startIcon={<Google />}
              onClick={handleGoogle}
              sx={{
                borderColor: "rgba(124, 92, 252, 0.3)",
                color: "text.primary",
                "&:hover": {
                  borderColor: "primary.main",
                  bgcolor: "rgba(124, 92, 252, 0.08)",
                },
              }}
            >
              Google
            </Button>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ textAlign: "center", mt: 2.5 }}
            >
              Don&apos;t have an account?{" "}
              <Link
                href="/register"
                style={{
                  color: "#7C5CFC",
                  textDecoration: "none",
                  fontWeight: 600,
                }}
              >
                Sign up
              </Link>
            </Typography>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
