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
import { FirebaseError } from "firebase/app";

export default function RegisterPage() {
  const { signUp, signInWithGoogle } = useAuth();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await signUp(email, password, name);
      router.push("/calendar");
    } catch (err) {
      const error = err as FirebaseError;

      if (error.code === "auth/email-already-in-use") {
        setError("This email is already registered. Try signing in.");
      } else {
        setError("Registration failed. Please try again.");
      }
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
          "radial-gradient(ellipse at 70% 50%, rgba(124, 92, 252, 0.08) 0%, transparent 60%), radial-gradient(ellipse at 30% 20%, rgba(79, 195, 247, 0.06) 0%, transparent 50%), #0F1629",
        p: 2,
      }}
    >
      <Box sx={{ width: "100%", maxWidth: 420 }}>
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
            Get started
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Create your Event Planner account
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
                label="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                fullWidth
                autoComplete="name"
              />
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
                autoComplete="new-password"
                helperText="At least 6 characters"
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
                {loading ? "Creating account…" : "Create Account"}
              </Button>
            </Box>

            <Divider
              sx={{ my: 2.5, color: "text.secondary", fontSize: "0.8rem" }}
            >
              or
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
              Continue with Google
            </Button>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ textAlign: "center", mt: 2.5 }}
            >
              Already have an account?{" "}
              <Link
                href="/login"
                style={{
                  color: "#7C5CFC",
                  textDecoration: "none",
                  fontWeight: 600,
                }}
              >
                Sign in
              </Link>
            </Typography>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
