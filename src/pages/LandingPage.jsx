import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Chip,
  Avatar,
  Stack,
  Paper,
} from "@mui/material";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import VerifiedIcon from "@mui/icons-material/Verified";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

const features = [
  {
    icon: <VerifiedIcon sx={{ fontSize: 36 }} />,
    color: "#0ea5e9",
    title: "أطباء معتمدون",
    desc: "نخبة من أفضل الأطباء بخبرات تتجاوز 10 سنوات",
  },
  {
    icon: <CalendarMonthIcon sx={{ fontSize: 36 }} />,
    color: "#10b981",
    title: "حجز فوري",
    desc: "احجز موعدك في ثوانٍ دون انتظار أو اتصالات",
  },
  {
    icon: <NotificationsActiveIcon sx={{ fontSize: 36 }} />,
    color: "#f59e0b",
    title: "تذكير تلقائي",
    desc: "نرسل لك تذكيراً قبل موعدك حتى لا تنساه",
  },
  {
    icon: <SupportAgentIcon sx={{ fontSize: 36 }} />,
    color: "#8b5cf6",
    title: "متابعة مستمرة",
    desc: "تواصل مع طبيبك بعد الزيارة بكل سهولة",
  },
];

const specialties = [
  { name: "طب عام", icon: "🏥", count: 12 },
  { name: "قلب وأوعية", icon: "❤️", count: 8 },
  { name: "جلدية", icon: "✨", count: 6 },
  { name: "عظام", icon: "🦴", count: 9 },
  { name: "أطفال", icon: "👶", count: 7 },
  { name: "نفسية", icon: "🧠", count: 5 },
];

const stats = [
  { num: "+500", label: "مريض يومياً" },
  { num: "+50", label: "طبيب متخصص" },
  { num: "98%", label: "نسبة الرضا" },
  { num: "24/7", label: "دعم متواصل" },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);

  // useEffect للـ animation عند التحميل
  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    document.title = "مدى هيلث - الرئيسية";
    return () => clearTimeout(timer);
  }, []);

  return (
    <Box>
      {/* ── Hero ── */}
      <Box
        sx={{
          background:
            "linear-gradient(135deg, #0f172a 0%, #0369a1 60%, #0ea5e9 100%)",
          minHeight: "90vh",
          display: "flex",
          alignItems: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative circle */}
        <Box
          sx={{
            position: "absolute",
            top: -100,
            left: -100,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "rgba(14,165,233,0.1)",
            pointerEvents: "none",
          }}
        />

        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(30px)",
                  transition: "all 0.7s ease",
                }}
              >
                <Chip
                  label="🏆 الأفضل في المنطقة"
                  variant="outlined"
                  sx={{
                    color: "#bae6fd",
                    borderColor: "rgba(255,255,255,0.3)",
                    mb: 3,
                  }}
                />
                <Typography
                  variant="h2"
                  fontWeight={900}
                  color="white"
                  lineHeight={1.2}
                  mb={2}
                >
                  صحتك أولويتنا
                  <br />
                  <Box component="span" sx={{ color: "#38bdf8" }}>
                    احجز طبيبك الآن
                  </Box>
                </Typography>
                <Typography
                  variant="h6"
                  color="grey.400"
                  mb={4}
                  fontWeight={400}
                  lineHeight={1.7}
                >
                  منصة مدى هيلث تجمعك بأفضل الأطباء المتخصصين. احجز موعدك بسهولة
                  وسرعة.
                </Typography>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                  <Button
                    variant="contained"
                    size="large"
                    endIcon={<ArrowBackIcon />}
                    onClick={() => navigate("/register")}
                    sx={{
                      bgcolor: "#0ea5e9",
                      px: 4,
                      py: 1.5,
                      boxShadow: "0 8px 24px rgba(14,165,233,0.4)",
                      "&:hover": { bgcolor: "#0284c7" },
                    }}
                  >
                    ابدأ الآن مجاناً
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    onClick={() => navigate("/services")}
                    sx={{
                      color: "grey.300",
                      borderColor: "rgba(255,255,255,0.3)",
                      px: 4,
                      py: 1.5,
                    }}
                  >
                    تعرف على خدماتنا
                  </Button>
                </Stack>
              </Box>
            </Grid>

            {/* Cards Preview */}
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(30px)",
                  transition: "all 0.9s ease",
                  display: "flex",
                  flexDirection: "column",
                  gap: 2,
                }}
              >
                {[
                  {
                    name: "د. خالد المنصور",
                    spec: "قلب وأوعية",
                    avail: "متاح الآن",
                    color: "#6366f1",
                    letter: "خ",
                  },
                  {
                    name: "د. سارة الأحمدي",
                    spec: "طب عام",
                    avail: "متاحة اليوم",
                    color: "#0ea5e9",
                    letter: "س",
                  },
                ].map((doc, i) => (
                  <Paper
                    key={i}
                    elevation={0}
                    sx={{
                      p: 2.5,
                      borderRadius: 3,
                      background: "rgba(255,255,255,0.08)",
                      backdropFilter: "blur(12px)",
                      border: "1px solid rgba(255,255,255,0.15)",
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                      mr: i === 1 ? 4 : 0,
                    }}
                  >
                    <Avatar
                      sx={{
                        bgcolor: doc.color,
                        width: 50,
                        height: 50,
                        fontSize: 20,
                        fontWeight: 700,
                      }}
                    >
                      {doc.letter}
                    </Avatar>
                    <Box flex={1}>
                      <Typography fontWeight={700} color="white">
                        {doc.name}
                      </Typography>
                      <Typography variant="body2" color="#7dd3fc">
                        {doc.spec}
                      </Typography>
                    </Box>
                    <Chip
                      label={doc.avail}
                      size="small"
                      sx={{
                        bgcolor: "#10b981",
                        color: "white",
                        fontWeight: 600,
                      }}
                    />
                  </Paper>
                ))}
                <Chip
                  label="✓ تم تأكيد حجزك!"
                  size="medium"
                  sx={{
                    bgcolor: "#10b981",
                    color: "white",
                    fontWeight: 700,
                    alignSelf: "center",
                    py: 1,
                    fontSize: 14,
                  }}
                />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ── Stats ── */}
      <Box
        sx={{
          bgcolor: "white",
          py: 4,
          boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={2} justifyContent="center">
            {stats.map((s, i) => (
              <Grid item xs={6} md={3} key={i}>
                <Box textAlign="center">
                  <Typography
                    variant="h3"
                    fontWeight={900}
                    color="primary.main"
                  >
                    {s.num}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    fontWeight={600}
                  >
                    {s.label}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ── Features ── */}
      <Container maxWidth="lg" sx={{ py: 10 }}>
        <Box textAlign="center" mb={6}>
          <Typography variant="h3" fontWeight={900} color="text.primary" mb={1}>
            لماذا مدى هيلث؟
          </Typography>
          <Typography variant="h6" color="text.secondary" fontWeight={400}>
            نقدم لك تجربة طبية متكاملة من الحجز حتى المتابعة
          </Typography>
        </Box>
        <Grid container spacing={3}>
          {features.map((f, i) => (
            <Grid item xs={12} sm={6} md={3} key={i}>
              <Card
                elevation={0}
                sx={{
                  textAlign: "center",
                  p: 3,
                  height: "100%",
                  border: "1px solid",
                  borderColor: "grey.100",
                  transition: "all 0.3s",
                  "&:hover": {
                    boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
                    transform: "translateY(-4px)",
                  },
                }}
              >
                <Box sx={{ color: f.color, mb: 2 }}>{f.icon}</Box>
                <Typography variant="h6" fontWeight={700} mb={1}>
                  {f.title}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  lineHeight={1.7}
                >
                  {f.desc}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* ── Specialties ── */}
      <Box sx={{ bgcolor: "#f0f9ff", py: 10 }}>
        <Container maxWidth="lg">
          <Box textAlign="center" mb={6}>
            <Typography variant="h3" fontWeight={900} mb={1}>
              التخصصات الطبية
            </Typography>
            <Typography variant="h6" color="text.secondary" fontWeight={400}>
              اختر التخصص المناسب
            </Typography>
          </Box>
          <Grid container spacing={2}>
            {specialties.map((s, i) => (
              <Grid item xs={6} sm={4} md={2} key={i}>
                <Card
                  elevation={0}
                  sx={{
                    textAlign: "center",
                    p: 3,
                    cursor: "pointer",
                    border: "2px solid transparent",
                    transition: "all 0.2s",
                    "&:hover": {
                      borderColor: "primary.main",
                      bgcolor: "primary.50",
                    },
                  }}
                  onClick={() => navigate("/services")}
                >
                  <Typography fontSize={36}>{s.icon}</Typography>
                  <Typography fontWeight={700} mt={1}>
                    {s.name}
                  </Typography>
                  <Typography
                    variant="caption"
                    color="primary.main"
                    fontWeight={600}
                  >
                    {s.count} طبيب
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ── CTA ── */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #0369a1, #0ea5e9)",
          py: 10,
          textAlign: "center",
        }}
      >
        <Container maxWidth="sm">
          <Typography variant="h3" fontWeight={900} color="white" mb={2}>
            جاهز لحجز موعدك؟
          </Typography>
          <Typography variant="h6" color="#bae6fd" mb={4} fontWeight={400}>
            انضم لآلاف المرضى الذين يثقون بمدى هيلث
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={() => navigate("/register")}
            sx={{
              bgcolor: "white",
              color: "primary.dark",
              px: 5,
              py: 1.8,
              fontSize: 16,
              fontWeight: 800,
              "&:hover": { bgcolor: "grey.100" },
            }}
          >
            إنشاء حساب مجاني ←
          </Button>
        </Container>
      </Box>
    </Box>
  );
}