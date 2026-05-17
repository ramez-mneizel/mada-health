import { useEffect, useState } from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  TextField,
  Button,
  Alert,
  Avatar,
} from "@mui/material";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import SendIcon from "@mui/icons-material/Send";

const contactInfo = [
  {
    icon: <PhoneIcon />,
    color: "#0ea5e9",
    title: "الهاتف",
    val: "920 000 000",
  },
  {
    icon: <EmailIcon />,
    color: "#10b981",
    title: "البريد",
    val: "info@mada-health.sa",
  },
  {
    icon: <LocationOnIcon />,
    color: "#f59e0b",
    title: "العنوان",
    val: "اربد ، المملكة الاردنية الهاشمية",
  },
  {
    icon: <AccessTimeIcon />,
    color: "#8b5cf6",
    title: "أوقات العمل",
    val: "السبت – الخميس، 8ص – 9م",
  },
];

export default function ContactPage() {
  useEffect(() => {
    document.title = "مدى هيلث - تواصل معنا";
  }, []);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSend = () => {
    if (!form.name.trim() || !form.message.trim()) {
      setError("يرجى ملء الاسم والرسالة على الأقل");
      return;
    }
    setError("");
    setSent(true);
  };

  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "80vh" }}>
      {/* Header */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #0f172a, #0369a1)",
          py: 8,
          textAlign: "center",
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h2" fontWeight={900} color="white" mb={2}>
            تواصل معنا
          </Typography>
          <Typography variant="h6" color="#94a3b8" fontWeight={400}>
            نحن هنا للإجابة على جميع استفساراتك
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={4}>
          {/* Info Cards */}
          <Grid item xs={12} md={4}>
            <Box display="flex" flexDirection="column" gap={2}>
              {contactInfo.map((c, i) => (
                <Card
                  key={i}
                  elevation={0}
                  sx={{
                    p: 2.5,
                    border: "1px solid",
                    borderColor: "grey.200",
                    borderRadius: 3,
                  }}
                >
                  <Box display="flex" alignItems="center" gap={2}>
                    <Avatar sx={{ bgcolor: c.color + "22", color: c.color }}>
                      {c.icon}
                    </Avatar>
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        {c.title}
                      </Typography>
                      <Typography fontWeight={700}>{c.val}</Typography>
                    </Box>
                  </Box>
                </Card>
              ))}
            </Box>
          </Grid>

          {/* Form */}
          <Grid item xs={12} md={8}>
            <Card
              elevation={0}
              sx={{
                p: 4,
                border: "1px solid",
                borderColor: "grey.200",
                borderRadius: 3,
              }}
            >
              <Typography variant="h5" fontWeight={800} mb={3}>
                أرسل لنا رسالة
              </Typography>

              {sent ? (
                <Alert severity="success" sx={{ borderRadius: 2 }}>
                  ✓ تم إرسال رسالتك بنجاح! سنتواصل معك خلال 24 ساعة.
                </Alert>
              ) : (
                <>
                  {error && (
                    <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
                      {error}
                    </Alert>
                  )}

                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="الاسم *"
                        value={form.name}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, name: e.target.value }))
                        }
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="البريد الإلكتروني"
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, email: e.target.value }))
                        }
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="رقم الجوال"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, phone: e.target.value }))
                        }
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="الرسالة *"
                        multiline
                        rows={5}
                        value={form.message}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, message: e.target.value }))
                        }
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <Button
                        fullWidth
                        variant="contained"
                        size="large"
                        endIcon={<SendIcon />}
                        onClick={handleSend}
                        sx={{ py: 1.5, borderRadius: 3 }}
                      >
                        إرسال الرسالة
                      </Button>
                    </Grid>
                  </Grid>
                </>
              )}
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
