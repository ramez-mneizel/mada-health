import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Chip,
  Avatar,
  TextField,
  InputAdornment,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

const doctors = [
  {
    id: 1,
    name: "د. سارة الأحمدي",
    specialty: "طب عام",
    rating: 4.9,
    exp: "12 سنة",
    patients: 1200,
    letter: "س",
    color: "#0ea5e9",
    available: true,
  },
  {
    id: 2,
    name: "د. خالد المنصور",
    specialty: "قلب وأوعية",
    rating: 4.8,
    exp: "18 سنة",
    patients: 2100,
    letter: "خ",
    color: "#6366f1",
    available: true,
  },
  {
    id: 3,
    name: "د. نورة العتيبي",
    specialty: "جلدية",
    rating: 4.7,
    exp: "9 سنة",
    patients: 980,
    letter: "ن",
    color: "#ec4899",
    available: false,
  },
  {
    id: 4,
    name: "د. فيصل الزهراني",
    specialty: "عظام",
    rating: 4.9,
    exp: "15 سنة",
    patients: 1650,
    letter: "ف",
    color: "#10b981",
    available: true,
  },
  {
    id: 5,
    name: "د. ريم السالم",
    specialty: "أطفال",
    rating: 5.0,
    exp: "11 سنة",
    patients: 1400,
    letter: "ر",
    color: "#f59e0b",
    available: true,
  },
  {
    id: 6,
    name: "د. عمر الحربي",
    specialty: "نفسية",
    rating: 4.6,
    exp: "20 سنة",
    patients: 890,
    letter: "ع",
    color: "#8b5cf6",
    available: false,
  },
];

const specialties = [
  "الكل",
  "طب عام",
  "قلب وأوعية",
  "جلدية",
  "عظام",
  "أطفال",
  "نفسية",
];

export default function ServicesPage() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("الكل");
  const [search, setSearch] = useState("");
  const [onlyAvail, setOnlyAvail] = useState(false);

  useEffect(() => {
    document.title = "مدى هيلث - خدماتنا";
  }, []);

  const filtered = doctors
    .filter((d) => filter === "الكل" || d.specialty === filter)
    .filter((d) => !onlyAvail || d.available)
    .filter((d) => d.name.includes(search) || d.specialty.includes(search));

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
            خدماتنا وأطباؤنا
          </Typography>
          <Typography variant="h6" color="#94a3b8" fontWeight={400}>
            اختر التخصص المناسب واحجز مع أفضل الأطباء
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        {/* Search + Filters */}
        <Box mb={4}>
          <TextField
            fullWidth
            placeholder="ابحث عن طبيب أو تخصص..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            sx={{ mb: 3, bgcolor: "white", borderRadius: 2 }}
          />

          <Box display="flex" gap={2} flexWrap="wrap" alignItems="center" width="100%"  sx={{ mb: 3 }}>
            {specialties.map((s) => (
              <Chip
                key={s}
                sx={{
                  px: 2.5, py: 2.5, fontSize: "0.9rem", flex:1
                }}
                label={s}
                clickable
                color={filter === s ? "primary" : "default"}
                variant={filter === s ? "filled" : "outlined"}
                onClick={() => setFilter(s)}
              />
            ))}
            <Chip
              label={onlyAvail ? "✓ متاح الآن" : "متاح الآن"}
              clickable
              color={onlyAvail ? "success" : "default"}

              sx={{
                  px: 2.5, py: 2.5, fontSize: "0.9rem", flex:1, minwidth: "fit-content"
                }}
              variant={onlyAvail ? "filled" : "outlined"}
              onClick={() => setOnlyAvail(!onlyAvail)}
            />
          </Box>
        </Box>

        {/* Doctors Grid */}
        <Grid container spacing={5}>
          {filtered.length === 0 ? (
            <Grid item xs={12}>
              <Box textAlign="center" py={8} color="text.secondary">
                <Typography fontSize={48}>🔍</Typography>
                <Typography variant="h6">لا توجد نتائج</Typography>
              </Box>
            </Grid>
          ) : (
            filtered.map((doc) => (
              <Grid item xs={12} sm={6} md={6} key={doc.id}>
                <Card
                  elevation={0}
                  sx={{
                    border: "1px solid",
                    borderColor: "grey.200",
                    borderRadius: 3,
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    transition: "all 0.3s",
                    "&:hover": {
                      boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
                      transform: "translateY(-4px)",
                    },
                  }}
                >
                  <CardContent
                    sx={{ flex: 1, display: "flex", flexDirection: "column" }}
                  >
                    <Box display="flex" justifyContent="space-between" mb={2}>
                      <Avatar
                        sx={{
                          bgcolor: doc.color,
                          width: 56,
                          height: 56,
                          fontSize: 22,
                          fontWeight: 800,
                        }}
                      >
                        {doc.letter}
                      </Avatar>
                      <Chip
                        size="small"
                        label={doc.available ? "● متاح" : "● غير متاح"}
                        sx={{
                          bgcolor: doc.available ? "#dcfce7" : "#fee2e2",
                          color: doc.available ? "#16a34a" : "#dc2626",
                          fontWeight: 700,
                        }}
                      />
                    </Box>

                    <Typography variant="h6" fontWeight={800} mb={0.5}>
                      {doc.name}
                    </Typography>
                    <Typography
                      variant="body2"
                      color="primary.main"
                      fontWeight={600}
                      mb={2}
                    >
                      {doc.specialty}
                    </Typography>

                    <Box display="flex" gap={2} mb={2} flexWrap="wrap">
                      <Typography variant="body2" color="text.secondary">
                        ⭐ {doc.rating}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        🕒 {doc.exp} خبرة
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        👥 {doc.patients.toLocaleString("ar")}
                      </Typography>
                    </Box>

                    <Button
                      fullWidth
                      variant={doc.available ? "contained" : "outlined"}
                      disabled={!doc.available}
                      endIcon={<ArrowBackIcon />}
                      onClick={() => navigate("/dashboard")}
                      sx={{ mt: "auto", borderRadius: 2 }}
                    >
                      {doc.available ? "احجز موعداً" : "غير متاح حالياً"}
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))
          )}
        </Grid>
      </Container>
    </Box>
  );
}
