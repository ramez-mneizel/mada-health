import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton, 
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemButton,
  Box,
  Avatar,
  Menu,
  MenuItem,
  Divider,
  Chip,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import DashboardIcon from "@mui/icons-material/Dashboard";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";

const publicLinks = [
  { label: "الرئيسية", path: "/" },
  { label: "من نحن", path: "/about" },
  { label: "خدماتنا", path: "/services" },
  { label: "تواصل معنا", path: "/contact" },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  const handleLogout = () => {
    logout();
    setAnchorEl(null);
    navigate("/");
  };

  const isActive = (path) => location.pathname === path;

  const allLinks = [
    ...publicLinks,
    ...(user?.role === "user"
      ? [
          {
            label: "لوحتي",
            path: "/dashboard",
            icon: <DashboardIcon fontSize="small" />,
          },
        ]
      : []),
    ...(user?.role === "admin"
      ? [
          {
            label: "لوحة الأدمن",
            path: "/admin",
            icon: <AdminPanelSettingsIcon fontSize="small" />,
          },
        ]
      : []),
  ];

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: "white",
          borderBottom: "1px solid",
          borderColor: "grey.200",
        }}
      >
        <Toolbar
          sx={{
            maxWidth: 1200,
            width: "100%",
            mx: "auto",
            px: { xs: 2, md: 4 },
          }}
        >
          {/* Logo */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              cursor: "pointer",
              flexGrow: { xs: 1, md: 0 },
            }}
            onClick={() => navigate("/")}
          >
            <MedicalServicesIcon sx={{ color: "primary.main", fontSize: 28 }} />
            <Typography variant="h6" fontWeight={800} color="primary.dark">
              مدى هيلث
            </Typography>
          </Box>

          {/* Desktop Links */}
          {!isMobile && (
            <Box
              sx={{
                display: "flex",
                gap: 0.5,
                flex: 1,
                justifyContent: "center",
              }}
            >
              {allLinks.map((l) => (
                <Button
                  key={l.path}
                  startIcon={l.icon}
                  onClick={() => navigate(l.path)}
                  sx={{
                    color: isActive(l.path) ? "primary.main" : "text.secondary",
                    fontWeight: isActive(l.path) ? 700 : 500,
                    borderBottom: isActive(l.path)
                      ? "2px solid"
                      : "2px solid transparent",
                    borderRadius: 0,
                    px: 2,
                  }}
                >
                  {l.label}
                </Button>
              ))}
            </Box>
          )}

          {/* Auth Buttons */}
          {!isMobile && (
            <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
              {user ? (
                <>
                  <Chip
                    label={user.role === "admin" ? "أدمن" : "مستخدم"}
                    size="small"
                    color={user.role === "admin" ? "secondary" : "primary"}
                    variant="outlined"
                  />
                  <Avatar
                    sx={{
                      bgcolor: "primary.main",
                      cursor: "pointer",
                      width: 36,
                      height: 36,
                      fontSize: 14,
                    }}
                    onClick={(e) => setAnchorEl(e.currentTarget)}
                  >
                    {user.name[0]}
                  </Avatar>
                  <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl)}
                    onClose={() => setAnchorEl(null)}
                    transformOrigin={{ horizontal: "right", vertical: "top" }}
                    anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
                  >
                    <MenuItem disabled>
                      <Typography variant="body2" color="text.secondary">
                        {user.name}
                      </Typography>
                    </MenuItem>
                    <Divider />
                    <MenuItem
                      onClick={() => {
                        navigate(
                          user.role === "admin" ? "/admin" : "/dashboard",
                        );
                        setAnchorEl(null);
                      }}
                    >
                      لوحة التحكم
                    </MenuItem>
                    <MenuItem
                      onClick={handleLogout}
                      sx={{ color: "error.main" }}
                    >
                      تسجيل الخروج
                    </MenuItem>
                  </Menu>
                </>
              ) : (
                <>
                  <Button variant="outlined" onClick={() => navigate("/login")}>
                    دخول
                  </Button>
                  <Button
                    variant="contained"
                    onClick={() => navigate("/register")}
                  >
                    إنشاء حساب
                  </Button>
                </>
              )}
            </Box>
          )}

          {/* Mobile Hamburger */}
          {isMobile && (
            <IconButton
              onClick={() => setDrawerOpen(true)}
              sx={{ color: "primary.main" }}
            >
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <Box sx={{ width: 260, pt: 2 }} role="presentation">
          <Typography
            variant="h6"
            fontWeight={800}
            color="primary.main"
            sx={{ px: 3, mb: 1 }}
          >
            ⚕ مدى هيلث
          </Typography>
          <Divider />
          <List>
            {allLinks.map((l) => (
              <ListItem key={l.path} disablePadding>
                <ListItemButton
                  selected={isActive(l.path)}
                  onClick={() => {
                    navigate(l.path);
                    setDrawerOpen(false);
                  }}
                >
                  <ListItemText
                    primary={l.label}
                    primaryTypographyProps={{
                      fontWeight: isActive(l.path) ? 700 : 400,
                    }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
          <Divider />
          <Box sx={{ p: 2, display: "flex", flexDirection: "column", gap: 1 }}>
            {user ? (
              <>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ px: 1 }}
                >
                  مرحباً، {user.name}
                </Typography>
                <Button
                  variant="outlined"
                  color="error"
                  fullWidth
                  onClick={handleLogout}
                >
                  تسجيل الخروج
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="outlined"
                  fullWidth
                  onClick={() => {
                    navigate("/login");
                    setDrawerOpen(false);
                  }}
                >
                  دخول
                </Button>
                <Button
                  variant="contained"
                  fullWidth
                  onClick={() => {
                    navigate("/register");
                    setDrawerOpen(false);
                  }}
                >
                  إنشاء حساب
                </Button>
              </>
            )}
          </Box>
        </Box>
      </Drawer>
    </>
  );
}
