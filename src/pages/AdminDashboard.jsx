import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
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
  Tabs,
  Tab,
  Badge,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import PeopleIcon from "@mui/icons-material/People";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";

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
const statuses = ["مؤكد", "معلق", "مكتمل", "ملغي"];
const statusColors = {
  مؤكد: "success",
  معلق: "warning",
  مكتمل: "info",
  ملغي: "error",
};

const emptyForm = {
  doctor: "",
  specialty: "",
  date: "",
  time: "",
  notes: "",
  status: "معلق",
  userName: "",
};

export default function AdminDashboard() {
  const { authFetch } = useAuth();

  const [appointments, setAppointments] = useState([]);
  const [users, setUsers] = useState([]);
  const [tab, setTab] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [filterStatus, setFilterStatus] = useState("الكل");

  const API_URL =
    import.meta.env?.VITE_API_BASE_URL || "http://localhost:5000/api";

  const flash = (msg) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  // 1. READ: جلب المواعيد والمستخدمين من الباك إند
  const fetchData = async () => {
    try {
      const resAppts = await authFetch(`${API_URL}/appointments`);
      if (resAppts.ok) {
        const dataAppts = await resAppts.json();
        setAppointments(dataAppts);
      }

      const resUsers = await authFetch(`${API_URL}/users`);
      if (resUsers.ok) {
        const dataUsers = await resUsers.json();
        setUsers(dataUsers);
      }
    } catch (err) {
      console.error("خطأ في جلب البيانات:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filtered =
    filterStatus === "الكل"
      ? appointments
      : appointments.filter((a) => a.status === filterStatus);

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
      notes: appt.notes || "",
      status: appt.status,
      userName: appt.userName || "",
    });
    setEditId(appt._id || appt.id);
    setFormError("");
    setDialogOpen(true);
  };

  const openDelete = (id) => {
    setDeleteId(id);
    setDeleteOpen(true);
  };

  // 2. CREATE & UPDATE: حفظ في سيرفر Node.js
  const handleSave = async () => {
    if (!form.doctor || !form.specialty || !form.date || !form.time) {
      setFormError("يرجى ملء جميع الحقول الإلزامية");
      return;
    }

    try {
      if (editId) {
        const res = await authFetch(`${API_URL}/appointments/${editId}`, {
          method: "PUT",
          body: JSON.stringify(form),
        });
        if (res.ok) {
          flash("تم تحديث الموعد ✓");
          fetchData();
        }
      } else {
        const res = await authFetch(`${API_URL}/appointments`, {
          method: "POST",
          body: JSON.stringify(form),
        });
        if (res.ok) {
          flash("تم إضافة الموعد ✓");
          fetchData();
        }
      }
    } catch (error) {
      setFormError("حدث خطأ أثناء الاتصال بالسيرفر");
    }
    setDialogOpen(false);
  };

  // 3. DELETE: حذف من سيرفر Node.js
  const handleDelete = async () => {
    try {
      const res = await authFetch(`${API_URL}/appointments/${deleteId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        flash("تم حذف الموعد ✓");
        fetchData();
      }
    } catch (error) {
      console.error("خطأ بالحذف:", error);
    }
    setDeleteOpen(false);
  };

  // Stats
  const confirmed = appointments.filter((a) => a.status === "مؤكد").length;
  const pending = appointments.filter((a) => a.status === "معلق").length;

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
          <Box display="flex" alignItems="center" gap={2}>
            <Avatar sx={{ bgcolor: "secondary.main", width: 48, height: 48 }}>
              <AdminPanelSettingsIcon />
            </Avatar>
            <Box>
              <Typography variant="h4" fontWeight={900} color="primary.dark">
                لوحة الأدمن
              </Typography>
              <Typography color="text.secondary">
                إدارة شاملة للمواعيد والمستخدمين
              </Typography>
            </Box>
          </Box>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={openAdd}
            sx={{ borderRadius: 3, px: 3 }}
          >
            إضافة موعد
          </Button>
        </Box>

        {successMsg && (
          <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }}>
            {successMsg}
          </Alert>
        )}

        {/* Stats */}
        <Grid container spacing={3} mb={4}>
          {[
            {
              label: "إجمالي المواعيد",
              val: appointments.length,
              color: "#0369a1",
              icon: <CalendarMonthIcon />,
            },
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
              icon: <CalendarMonthIcon />,
            },
            {
              label: "المستخدمون",
              val: users.length,
              color: "#8b5cf6",
              icon: <PeopleIcon />,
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

        {/* Tabs */}
        <Tabs
          value={tab}
          onChange={(_, v) => setTab(v)}
          sx={{ mb: 3 }}
          TabIndicatorProps={{ style: { height: 3 } }}
        >
          <Tab
            label={
              <Badge badgeContent={appointments.length} color="primary">
                المواعيد&nbsp;&nbsp;
              </Badge>
            }
          />
          <Tab
            label={
              <Badge badgeContent={users.length} color="secondary">
                المستخدمون&nbsp;&nbsp;
              </Badge>
            }
          />
        </Tabs>

        {/* ── TAB 0: Appointments ── */}
        {tab === 0 && (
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
              flexWrap="wrap"
              gap={2}
            >
              <Typography variant="h6" fontWeight={700}>
                جميع المواعيد
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap">
                {["الكل", ...statuses].map((s) => (
                  <Chip
                    key={s}
                    label={s}
                    size="small"
                    variant={filterStatus === s ? "filled" : "outlined"}
                    color={filterStatus === s ? "primary" : "default"}
                    onClick={() => setFilterStatus(s)}
                    sx={{ cursor: "pointer" }}
                  />
                ))}
              </Stack>
            </Box>
            <Divider />
            <TableContainer>
              <Table>
                <TableHead sx={{ bgcolor: "grey.50" }}>
                  <TableRow>
                    {[
                      "المريض",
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
                  {filtered.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={7}
                        align="center"
                        sx={{ py: 6, color: "text.secondary" }}
                      >
                        لا توجد مواعيد
                      </TableCell>
                    </TableRow>
                  ) : (
                    filtered.map((a) => (
                      <TableRow key={a._id || a.id} hover>
                        <TableCell>
                          <Box display="flex" alignItems="center" gap={1}>
                            <Avatar
                              sx={{
                                bgcolor: "secondary.light",
                                width: 32,
                                height: 32,
                                fontSize: 13,
                              }}
                            >
                              {(a.userName || "م")[0]}
                            </Avatar>
                            {a.userName || "غير محدد"}
                          </Box>
                        </TableCell>
                        <TableCell>{a.doctor}</TableCell>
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
                            >
                              <EditIcon fontSize="small" />
                            </IconButton>
                            <IconButton
                              size="small"
                              color="error"
                              onClick={() => openDelete(a._id || a.id)}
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
        )}

        {/* ── TAB 1: Users ── */}
        {tab === 1 && (
          <Paper
            elevation={0}
            sx={{
              borderRadius: 3,
              border: "1px solid",
              borderColor: "grey.200",
              overflow: "hidden",
            }}
          >
            <Box p={3}>
              <Typography variant="h6" fontWeight={700}>
                المستخدمون المسجلون
              </Typography>
            </Box>
            <Divider />
            <TableContainer>
              <Table>
                <TableHead sx={{ bgcolor: "grey.50" }}>
                  <TableRow>
                    {["المستخدم", "البريد الإلكتروني", "الدور"].map((h) => (
                      <TableCell key={h} sx={{ fontWeight: 700 }}>
                        {h}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {users.map((u) => (
                    <TableRow key={u._id || u.id} hover>
                      <TableCell>
                        <Box display="flex" alignItems="center" gap={1}>
                          <Avatar
                            sx={{
                              bgcolor:
                                u.role === "admin"
                                  ? "secondary.main"
                                  : "primary.main",
                              width: 36,
                              height: 36,
                            }}
                          >
                            {(u.name || "U")[0]}
                          </Avatar>
                          <Typography fontWeight={600}>{u.name}</Typography>
                        </Box>
                      </TableCell>
                      <TableCell>{u.email}</TableCell>
                      <TableCell>
                        <Chip
                          label={u.role === "admin" ? "أدمن" : "مستخدم"}
                          size="small"
                          color={u.role === "admin" ? "secondary" : "primary"}
                          variant="outlined"
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        )}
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
          {editId ? "تعديل الموعد" : "إضافة موعد جديد"}
        </DialogTitle>
        <DialogContent>
          {formError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {formError}
            </Alert>
          )}
          <Grid container spacing={2} mt={0.5}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="اسم المريض *"
                value={form.userName}
                onChange={(e) =>
                  setForm((f) => ({ ...f, userName: e.target.value }))
                }
              />
            </Grid>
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
            <Grid item xs={12} sm={6}>
              <TextField
                select
                fullWidth
                label="الحالة"
                value={form.status}
                onChange={(e) =>
                  setForm((f) => ({ ...f, status: e.target.value }))
                }
              >
                {statuses.map((s) => (
                  <MenuItem key={s} value={s}>
                    {s}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="ملاحظات"
                multiline
                rows={2}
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
            {editId ? "حفظ التعديلات" : "إضافة الموعد"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* ── Delete Dialog ── */}
      <Dialog
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        PaperProps={{ sx: { borderRadius: 3 } }}
      >
        <DialogTitle fontWeight={800} color="error.main">
          تأكيد الحذف
        </DialogTitle>
        <DialogContent>
          <Typography>هل أنت متأكد من حذف هذا الموعد؟</Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
          <Button variant="outlined" onClick={() => setDeleteOpen(false)}>
            إلغاء
          </Button>
          <Button variant="contained" color="error" onClick={handleDelete}>
            حذف
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
