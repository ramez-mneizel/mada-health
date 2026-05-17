import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useAppointments } from "../context/AppointmentContext";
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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Alert,
  Stack,
  Divider,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PendingIcon from "@mui/icons-material/Pending";

const doctors = [
  "د. سارة الأحمدي",
  "د. خالد المنصور",
  "د. نورة العتيبي",
  "د. فيصل الزهراني",
  "د. ريم السالم",
  "د. عمر الحربي",
];
const specialties = ["طب عام", "قلب وأوعية", "جلدية", "عظام", "أطفال", "نفسية"];
const times = [
  "08:00 ص",
  "09:00 ص",
  "10:00 ص",
  "11:00 ص",
  "12:00 م",
  "02:00 م",
  "03:00 م",
  "04:00 م",
];
const statusColors = {
  مؤكد: "success",
  معلق: "warning",
  مكتمل: "info",
  ملغي: "error",
};

const emptyForm = { doctor: "", specialty: "", date: "", time: "", notes: "" };

export default function UserDashboard() {
  const { user } = useAuth();
  const {
    getUserAppointments,
    addAppointment,
    updateAppointment,
    deleteAppointment,
  } = useAppointments();

  const [appointments, setAppointments] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // useEffect لجلب مواعيد المستخدم
  useEffect(() => {
    setAppointments(getUserAppointments(user.id));
  }, [user.id]);

  // تحديث عند تغيير appointments في الـ context
  useEffect(() => {
    setAppointments(getUserAppointments(user.id));
  });

  const openAdd = () => {
    setForm(emptyForm);
    setEditId(null);
    setFormError("");
    setDialogOpen(true);
  };
  const openEdit = (appt) => {
    setForm({
      doctor: appt.doctor,
      specialty: appt.specialty,
      date: appt.date,
      time: appt.time,
      notes: appt.notes,
    });
    setEditId(appt.id);
    setFormError("");
    setDialogOpen(true);
  };
  const openDelete = (id) => {
    setDeleteId(id);
    setDeleteOpen(true);
  };

  const handleSave = () => {
    if (!form.doctor || !form.specialty || !form.date || !form.time) {
      setFormError("يرجى ملء جميع الحقول الإلزامية");
      return;
    }
    if (editId) {
      updateAppointment(editId, form);
      flash("تم تحديث الموعد بنجاح ✓");
    } else {
      addAppointment({
        ...form,
        userId: user.id,
        userName: user.name,
        status: "معلق",
      });
      flash("تم إضافة الموعد بنجاح ✓");
    }
    setDialogOpen(false);
  };

  const handleDelete = () => {
    deleteAppointment(deleteId);
    setDeleteOpen(false);
    flash("تم حذف الموعد ✓");
  };

  const flash = (msg) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  // Stats
  const confirmed = appointments.filter((a) => a.status === "مؤكد").length;
  const pending = appointments.filter((a) => a.status === "معلق").length;
  const completed = appointments.filter((a) => a.status === "مكتمل").length;

  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "80vh", py: 4 }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box
          mb={4}
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          flexWrap="wrap"
          gap={2}
        >
          <Box>
            <Typography variant="h4" fontWeight={900} color="primary.dark">
              مرحباً، {user.name} 👋
            </Typography>
            <Typography color="text.secondary">إدارة مواعيدك الطبية</Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={openAdd}
            sx={{ borderRadius: 3, px: 3 }}
          >
            حجز موعد جديد
          </Button>
        </Box>

        {successMsg && (
          <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }}>
            {successMsg}
          </Alert>
        )}

        {/* Stats Cards */}
        <Grid container spacing={3} mb={4}>
          {[
            {
              label: "مواعيد مؤكدة",
              val: confirmed,
              color: "#10b981",
              icon: <CheckCircleIcon />,
            },
            {
              label: "بانتظار التأكيد",
              val: pending,
              color: "#f59e0b",
              icon: <PendingIcon />,
            },
            {
              label: "مواعيد مكتملة",
              val: completed,
              color: "#0ea5e9",
              icon: <CalendarMonthIcon />,
            },
            {
              label: "إجمالي مواعيدي",
              val: appointments.length,
              color: "#8b5cf6",
              icon: <CalendarMonthIcon />,
            },
          ].map((s, i) => (
            <Grid item xs={6} md={3} key={i}>
              <Card
                elevation={0}
                sx={{
                  border: "1px solid",
                  borderColor: "grey.200",
                  borderRadius: 3,
                }}
              >
                <CardContent>
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                  >
                    <Box>
                      <Typography variant="h4" fontWeight={900} color={s.color}>
                        {s.val}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {s.label}
                      </Typography>
                    </Box>
                    <Avatar sx={{ bgcolor: s.color + "22", color: s.color }}>
                      {s.icon}
                    </Avatar>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Appointments Table */}
        <Paper
          elevation={0}
          sx={{
            borderRadius: 3,
            border: "1px solid",
            borderColor: "grey.200",
            overflow: "hidden",
          }}
        >
          <Box
            p={3}
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            <Typography variant="h6" fontWeight={700}>
              مواعيدي
            </Typography>
            <Chip
              label={`${appointments.length} موعد`}
              color="primary"
              variant="outlined"
            />
          </Box>
          <Divider />
          <TableContainer>
            <Table>
              <TableHead sx={{ bgcolor: "grey.50" }}>
                <TableRow>
                  {[
                    "الطبيب",
                    "التخصص",
                    "التاريخ",
                    "الوقت",
                    "الحالة",
                    "إجراءات",
                  ].map((h) => (
                    <TableCell key={h} sx={{ fontWeight: 700 }}>
                      {h}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {appointments.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={6}
                      align="center"
                      sx={{ py: 6, color: "text.secondary" }}
                    >
                      لا يوجد مواعيد — ابدأ بحجز موعدك الأول!
                    </TableCell>
                  </TableRow>
                ) : (
                  appointments.map((a) => (
                    <TableRow key={a.id} hover>
                      <TableCell>
                        <Box display="flex" alignItems="center" gap={1}>
                          <Avatar
                            sx={{
                              bgcolor: "primary.light",
                              width: 32,
                              height: 32,
                              fontSize: 13,
                            }}
                          >
                            {a.doctor[3]}
                          </Avatar>
                          {a.doctor}
                        </Box>
                      </TableCell>
                      <TableCell>{a.specialty}</TableCell>
                      <TableCell>{a.date}</TableCell>
                      <TableCell>{a.time}</TableCell>
                      <TableCell>
                        <Chip
                          label={a.status}
                          size="small"
                          color={statusColors[a.status] || "default"}
                          variant="outlined"
                        />
                      </TableCell>
                      <TableCell>
                        <Stack direction="row" spacing={1}>
                          <IconButton
                            size="small"
                            color="primary"
                            onClick={() => openEdit(a)}
                            disabled={a.status === "مكتمل"}
                          >
                            <EditIcon fontSize="small" />
                          </IconButton>
                          <IconButton
                            size="small"
                            color="error"
                            onClick={() => openDelete(a.id)}
                          >
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Container>

      {/* ── Add/Edit Dialog ── */}
      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: 3 } }}
      >
        <DialogTitle fontWeight={800}>
          {editId ? "تعديل الموعد" : "حجز موعد جديد"}
        </DialogTitle>
        <DialogContent>
          {formError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {formError}
            </Alert>
          )}
          <Grid container spacing={2} mt={0.5}>
            <Grid item xs={12} sm={6}>
              <TextField
                select
                fullWidth
                label="الطبيب *"
                value={form.doctor}
                onChange={(e) =>
                  setForm((f) => ({ ...f, doctor: e.target.value }))
                }
              >
                {doctors.map((d) => (
                  <MenuItem key={d} value={d}>
                    {d}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                select
                fullWidth
                label="التخصص *"
                value={form.specialty}
                onChange={(e) =>
                  setForm((f) => ({ ...f, specialty: e.target.value }))
                }
              >
                {specialties.map((s) => (
                  <MenuItem key={s} value={s}>
                    {s}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="التاريخ *"
                type="date"
                value={form.date}
                onChange={(e) =>
                  setForm((f) => ({ ...f, date: e.target.value }))
                }
                InputLabelProps={{ shrink: true }}
                inputProps={{ min: new Date().toISOString().split("T")[0] }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                select
                fullWidth
                label="الوقت *"
                value={form.time}
                onChange={(e) =>
                  setForm((f) => ({ ...f, time: e.target.value }))
                }
              >
                {times.map((t) => (
                  <MenuItem key={t} value={t}>
                    {t}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="ملاحظات (اختياري)"
                multiline
                rows={3}
                value={form.notes}
                onChange={(e) =>
                  setForm((f) => ({ ...f, notes: e.target.value }))
                }
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
          <Button variant="outlined" onClick={() => setDialogOpen(false)}>
            إلغاء
          </Button>
          <Button variant="contained" onClick={handleSave}>
            {editId ? "حفظ التعديلات" : "تأكيد الحجز"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* ── Delete Confirm Dialog ── */}
      <Dialog
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        PaperProps={{ sx: { borderRadius: 3 } }}
      >
        <DialogTitle fontWeight={800} color="error.main">
          تأكيد الحذف
        </DialogTitle>
        <DialogContent>
          <Typography>
            هل أنت متأكد من حذف هذا الموعد؟ لا يمكن التراجع عن هذا الإجراء.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
          <Button variant="outlined" onClick={() => setDeleteOpen(false)}>
            إلغاء
          </Button>
          <Button variant="contained" color="error" onClick={handleDelete}>
            حذف الموعد
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}