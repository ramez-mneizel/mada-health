import { useState } from "react";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Alert,
  Link,
  InputAdornment,
  IconButton,
  Divider,
  Chip,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setError("");
    if (!form.email || !form.password) {
      setError("يرجى ملء جميع الحقول");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600)); // محاكاة طلب API
    const result = login(form.email, form.password);
    setLoading(false);
    if (!result.success) {
      setError(result.message);
      return;
    }
    navigate(result.role === "admin" ? "/admin" : "/dashboard", {
      replace: true,
    });
  };

  const fillDemo = (role) => {
    setForm(
      role === "admin"
        ? { email: "admin@mada.sa", password: "admin123" }
        : { email: "user@mada.sa", password: "user123" },
    );
    setError("");
  };

  return (
    <Box
      sx={{
        minHeight: "80vh",
        display: "flex",
        alignItems: "center",
        background: "linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)",
        py: 6,
      }}
    >
      <Container maxWidth="xs">
        <Paper
          elevation={0}
          sx={{
            p: 4,
            borderRadius: 4,
            border: "1px solid",
            borderColor: "grey.200",
          }}
        >
          {/* Logo */}
          <Box textAlign="center" mb={3}>
            <MedicalServicesIcon
              sx={{ fontSize: 48, color: "primary.main", mb: 1 }}
            />
            <Typography variant="h5" fontWeight={800} color="primary.dark">
              مدى هيلث
            </Typography>
            <Typography variant="body2" color="text.secondary">
              تسجيل الدخول لحسابك
            </Typography>
          </Box>

          {/* Demo Chips */}
          <Box mb={3}>
            <Typography
              variant="caption"
              color="text.secondary"
              display="block"
              mb={1}
              textAlign="center"
            >
              حسابات تجريبية للعرض:
            </Typography>
            <Box display="flex" gap={1} justifyContent="center">
              <Chip
                label="دخول كمستخدم"
                size="small"
                color="primary"
                variant="outlined"
                onClick={() => fillDemo("user")}
                sx={{ cursor: "pointer" }}
              />
              <Chip
                label="دخول كأدمن"
                size="small"
                color="secondary"
                variant="outlined"
                onClick={() => fillDemo("admin")}
                sx={{ cursor: "pointer" }}
              />
            </Box>
          </Box>

          <Divider sx={{ mb: 3 }} />

          {error && (
            <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
              {error}
            </Alert>
          )}

          <TextField
            fullWidth
            label="البريد الإلكتروني"
            type="email"
            variant="outlined"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            sx={{ mb: 2 }}
          />

          <TextField
            fullWidth
            label="كلمة المرور"
            variant="outlined"
            type={showPass ? "text" : "password"}
            value={form.password}
            onChange={(e) =>
              setForm((f) => ({ ...f, password: e.target.value }))
            }
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPass(!showPass)} edge="end">
                    {showPass ? <VisibilityOffIcon /> : <VisibilityIcon />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{ mb: 3 }}
          />

          <Button
            fullWidth
            variant="contained"
            size="large"
            onClick={handleSubmit}
            disabled={loading}
            sx={{ py: 1.5, fontSize: 16, fontWeight: 700, borderRadius: 3 }}
          >
            {loading ? "جاري الدخول..." : "تسجيل الدخول"}
          </Button>

          <Typography
            textAlign="center"
            mt={3}
            variant="body2"
            color="text.secondary"
          >
            ليس لديك حساب؟{" "}
            <Link
              component={RouterLink}
              to="/register"
              fontWeight={700}
              color="primary.main"
            >
              إنشاء حساب جديد
            </Link>
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}
