import { useEffect } from "react";
import { Box, Container, Typography, Grid, Card, CardContent, Avatar, Divider } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import EmojiPeopleIcon from "@mui/icons-material/EmojiPeople";
import StarIcon from "@mui/icons-material/Star";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";

const values = [
  { icon: <FavoriteIcon />,       color: "#ef4444", title: "الرعاية أولاً",    desc: "نضع صحة المريض في مقدمة كل قرار نتخذه" },
  { icon: <StarIcon />,           color: "#f59e0b", title: "التميز والجودة",   desc: "نسعى دائماً لتقديم أعلى معايير الجودة الطبية" },
  { icon: <EmojiPeopleIcon />,    color: "#10b981", title: "الشراكة المجتمعية", desc: "نبني علاقات ثقة مع مجتمعنا ومرضانا" },
  { icon: <LocalHospitalIcon />,  color: "#0ea5e9", title: "الابتكار الطبي",   desc: "نواكب أحدث التقنيات والأساليب الطبية العالمية" },
];

const team = [
  { name: "د. سارة الأحمدي",   role: "المدير الطبي",        letter: "س", color: "#0ea5e9" },
  { name: "د. خالد المنصور",   role: "رئيس قسم القلب",      letter: "خ", color: "#6366f1" },
  { name: "د. ريم السالم",     role: "رئيسة قسم الأطفال",   letter: "ر", color: "#f59e0b" },
  { name: "د. فيصل الزهراني", role: "رئيس قسم العظام",      letter: "ف", color: "#10b981" },
];

export default function AboutPage() {
  useEffect(() => { document.title = "مدى هيلث - من نحن"; }, []);

  return (
    <Box>
      {/* Hero */}
      <Box sx={{ background: "linear-gradient(135deg, #0f172a, #0369a1)", py: 10, textAlign: "center" }}>
        <Container maxWidth="md">
          <Typography variant="h2" fontWeight={900} color="white" mb={2}>من نحن</Typography>
          <Typography variant="h6" color="#94a3b8" fontWeight={400} lineHeight={1.8}>
            منصة مدى هيلث تأسست عام 2020 بهدف تحويل تجربة الرعاية الصحية
            في المملكة الاردنية الهاشمية من خلال التكنولوجيا والابتكار.
          </Typography>
        </Container>
      </Box>

      {/* Mission */}
      <Container maxWidth="lg" sx={{ py: 10 }}>
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="overline" color="primary.main" fontWeight={700}>رسالتنا</Typography>
            <Typography variant="h3" fontWeight={900} mb={3}>
              نجعل الرعاية الصحية في متناول الجميع
            </Typography>
            <Typography color="text.secondary" lineHeight={1.9} mb={2}>
              نؤمن بأن كل إنسان يستحق الحصول على رعاية طبية عالية الجودة بسهولة ويسر.
              لذلك بنينا منصة رقمية تربطك بأفضل الأطباء في أي وقت ومن أي مكان.
            </Typography>
            <Typography color="text.secondary" lineHeight={1.9}>
              منذ تأسيسنا، خدمنا أكثر من 50,000 مريض وتعاملنا مع أكثر من 50 طبيباً متخصصاً
              في مختلف التخصصات الطبية.
            </Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Grid container spacing={2}>
              {[
                { num: "50K+", label: "مريض بثقتنا" },
                { num: "50+",  label: "طبيب متخصص"  },
                { num: "98%",  label: "نسبة الرضا"  },
                { num: "5+",   label: "سنوات خبرة"  },
              ].map((s, i) => (
                <Grid item xs={6} key={i}>
                  <Card elevation={0} sx={{ textAlign: "center", p: 3, border: "1px solid", borderColor: "grey.200", borderRadius: 3 }}>
                    <Typography variant="h3" fontWeight={900} color="primary.main">{s.num}</Typography>
                    <Typography variant="body2" color="text.secondary" fontWeight={600}>{s.label}</Typography>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Container>

      <Divider />

      {/* Values */}
      <Box sx={{ bgcolor: "#f8fafc", py: 10 }}>
        <Container maxWidth="lg">
          <Box textAlign="center" mb={6}>
            <Typography variant="h3" fontWeight={900} mb={1}>قيمنا</Typography>
            <Typography color="text.secondary" variant="h6" fontWeight={400}>المبادئ التي تقود عملنا</Typography>
          </Box>
          <Grid container spacing={3}>
            {values.map((v, i) => (
              <Grid item xs={12} sm={6} md={3} key={i}>
                <Card elevation={0} sx={{ p: 3, textAlign: "center", border: "1px solid", borderColor: "grey.100", height: "100%",
                  transition: "all 0.3s", "&:hover": { boxShadow: "0 8px 24px rgba(0,0,0,0.08)", transform: "translateY(-4px)" } }}>
                  <Avatar sx={{ bgcolor: v.color + "22", color: v.color, mx: "auto", mb: 2, width: 56, height: 56 }}>
                    {v.icon}
                  </Avatar>
                  <Typography variant="h6" fontWeight={700} mb={1}>{v.title}</Typography>
                  <Typography variant="body2" color="text.secondary" lineHeight={1.7}>{v.desc}</Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Team */}
      <Container maxWidth="lg" sx={{ py: 10 }}>
        <Box textAlign="center" mb={6}>
          <Typography variant="h3" fontWeight={900} mb={1}>فريق القيادة</Typography>
          <Typography color="text.secondary" variant="h6" fontWeight={400}>نخبة من أفضل الكفاءات الطبية</Typography>
        </Box>
        <Grid container spacing={3} justifyContent="center">
          {team.map((t, i) => (
            <Grid item xs={6} md={3} key={i}>
              <Card elevation={0} sx={{ textAlign: "center", p: 3, border: "1px solid", borderColor: "grey.200", borderRadius: 3 }}>
                <Avatar sx={{ bgcolor: t.color, width: 72, height: 72, fontSize: 28, fontWeight: 800, mx: "auto", mb: 2 }}>
                  {t.letter}
                </Avatar>
                <Typography fontWeight={700}>{t.name}</Typography>
                <Typography variant="body2" color="text.secondary">{t.role}</Typography>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}