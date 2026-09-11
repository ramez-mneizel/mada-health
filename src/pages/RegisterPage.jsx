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
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "الاسم مطلوب";
    if (!form.email.includes("@")) e.email = "بريد إلكتروني غير صحيح";
    if (form.password.length < 6) e.password = "كلمة المرور 6 أحرف على الأقل";
    if (form.password !== form.confirm)
      e.confirm = "كلمتا المرور غير متطابقتين";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    setApiError("");
    if (!validate()) return;
    setLoading(true);
    const result = await register(form.name, form.email, form.password);
    setLoading(false);

    if (!result.success) {
      setApiError(result.message);
      return;
    }

    if (result.pendingApproval) {
      setApiError(result.message);
      return;
    }

    navigate("/dashboard", { replace: true });
  };

  const field = (key, label, type = "text") => (
    <TextField
      fullWidth
      label={label}
      type={(key === "password" || key === "confirm") ? (showPass ? "text" : "password") : type}
      variant="outlined"
      value={form[key]}
      onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
      error={Boolean(errors[key])}
      helperText={errors[key]}
      sx={{ mb: 2 }}
      InputProps={
        key === "password" || key === "confirm"
          ? {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPass(!showPass)} edge="end">
                    {showPass ? <VisibilityOffIcon /> : <VisibilityIcon />}
                  </IconButton>
                </InputAdornment>
              ),
            }
          : undefined
      }
      inputProps={{
        type:
          (key === "password" || key === "confirm") && !showPass
            ? "password"
            : "text",
      }}
    />
  );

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
          <Box textAlign="center" mb={3}>
            <MedicalServicesIcon
              sx={{ fontSize: 48, color: "primary.main", mb: 1 }}
            />
            <Typography variant="h5" fontWeight={800} color="primary.dark">
              إنشاء حساب جديد
            </Typography>
            <Typography variant="body2" color="text.secondary">
              انضم إلى مدى هيلث مجاناً
            </Typography>
          </Box>

          {apiError && (
            <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
              {apiError}
            </Alert>
          )}

          {field("name", "الاسم الكامل")}
          {field("email", "البريد الإلكتروني", "email")}
          {field("password", "كلمة المرور")}
          {field("confirm", "تأكيد كلمة المرور")}

          <Button
            fullWidth
            variant="contained"
            size="large"
            onClick={handleSubmit}
            disabled={loading}
            sx={{
              py: 1.5,
              fontSize: 16,
              fontWeight: 700,
              borderRadius: 3,
              mb: 2,
            }}
          >
            {loading ? "جاري الإنشاء..." : "إنشاء الحساب"}
          </Button>

          <Typography textAlign="center" variant="body2" color="text.secondary">
            لديك حساب بالفعل؟{" "}
            <Link
              component={RouterLink}
              to="/login"
              fontWeight={700}
              color="primary.main"
            >
              تسجيل الدخول
            </Link>
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}
