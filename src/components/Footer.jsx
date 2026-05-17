import { useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Grid,
  Link,
  Divider,
  IconButton,
} from "@mui/material";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";

export default function Footer() {
  const navigate = useNavigate();
  const year = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{ bgcolor: "#0f172a", color: "grey.400", pt: 6, pb: 3, mt: "auto" }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} mb={4}>
          {/* Brand */}
          <Grid item xs={12} md={4}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
              <MedicalServicesIcon sx={{ color: "#38bdf8", fontSize: 28 }} />
              <Typography variant="h6" fontWeight={800} color="white">
                مدى هيلث
              </Typography>
            </Box>
            <Typography variant="body2" lineHeight={1.8} color="grey.500">
              منصة طبية متكاملة تجمعك بأفضل الأطباء المتخصصين. نؤمن بأن الرعاية
              الصحية حق للجميع.
            </Typography>
          </Grid>

          {/* Links */}
          <Grid item xs={6} md={2}>
            <Typography
              variant="subtitle2"
              fontWeight={700}
              color="white"
              mb={2}
            >
              روابط سريعة
            </Typography>
            {[
              { label: "الرئيسية", path: "/" },
              { label: "من نحن", path: "/about" },
              { label: "خدماتنا", path: "/services" },
              { label:  "   تواصل معنا", path: "/contact" },
            ].map((l) => (
              <Link
                key={l.path}
                component="button"
                display="block"
                underline="hover"
                color="grey.500"
                variant="body2"
                mb={1}
                onClick={() => navigate(l.path)}
                sx={{ fontFamily: "Tajawal, sans-serif" }}
              >
                {l.label}
              </Link>
            ))}
          </Grid>

          {/* Services */}
          <Grid item xs={6} md={2}>
            <Typography
              variant="subtitle2"
              fontWeight={700}
              color="white"
              mb={2}
            >
              التخصصات
            </Typography>
            {["طب عام", "قلب وأوعية", "جلدية", "عظام", "أطفال"].map((s) => (
              <Typography key={s} variant="body2" color="grey.500" mb={1}>
                {s}
              </Typography>
            ))}
          </Grid>

          {/* Contact */}
          <Grid item xs={12} md={4}>
            <Typography
              variant="subtitle2"
              fontWeight={700}
              color="white"
              mb={2}
            >
              تواصل معنا
            </Typography>
            {[
              { icon: <PhoneIcon fontSize="small" />, text: "920 000 000" },
              {
                icon: <EmailIcon fontSize="small" />,
                text: "info@mada-health.jo",
              },
              {
                icon: <LocationOnIcon fontSize="small" />,
                text: "اربد ، المملكة الاردنية الهاشمية",
              },
            ].map((item, i) => (
              <Box
                key={i}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  mb: 1.5,
                  color: "grey.500",
                }}
              >
                {item.icon}
                <Typography variant="body2">{item.text}</Typography>
              </Box>
            ))}
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: "grey.800", mb: 3 }} />
        <Typography variant="body2" color="grey.600" textAlign="center">
          © {year} مدى هيلث — جميع الحقوق محفوظة
        </Typography>
      </Container>
    </Box>
  );
}
