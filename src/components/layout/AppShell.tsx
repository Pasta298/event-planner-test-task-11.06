"use client";

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Avatar,
  Typography,
  Divider,
  Tooltip,
  IconButton,
} from "@mui/material";
import {
  CalendarMonth,
  Logout,
  CalendarToday,
  ChevronLeft,
  ChevronRight,
} from "@mui/icons-material";
import { useAuth } from "@/contexts/AuthContext";

const DRAWER_WIDTH = 260;
const DRAWER_COLLAPSED = 72;

const navItems = [
  { label: "Calendar", icon: <CalendarMonth />, href: "/calendar" },
];

export default function AppShell({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = async () => {
    await logout();
    router.push("/login");
  };

  const drawerWidth = collapsed ? DRAWER_COLLAPSED : DRAWER_WIDTH;

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        bgcolor: "background.default",
      }}
    >
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          transition: "width 0.25s ease",
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            transition: "width 0.25s ease",
            overflowX: "hidden",
            bgcolor: "#111827",
            border: "none",
            borderRight: "1px solid rgba(124, 92, 252, 0.1)",
            display: "flex",
            flexDirection: "column",
          },
        }}
      >
        <Box
          sx={{
            px: collapsed ? 1.5 : 2.5,
            py: 2.5,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 1.5,
            minHeight: 72,
          }}
        >
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: "10px",
              flexShrink: 0,
              background: "linear-gradient(135deg, #7C5CFC, #9B80FF)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 4px 16px rgba(124, 92, 252, 0.4)",
            }}
          >
            <CalendarToday sx={{ fontSize: 18, color: "white" }} />
          </Box>
          {!collapsed && (
            <Typography
              variant="h6"
              color="text.primary"
              noWrap
              sx={{ fontWeight: 700 }}
            >
              Event Planner
            </Typography>
          )}
        </Box>

        <Divider sx={{ borderColor: "rgba(124, 92, 252, 0.1)" }} />

        <List sx={{ flex: 1, px: 1, pt: 1.5 }}>
          {navItems.map((item) => {
            const isActive = pathname === item.href.split("?")[0];
            return (
              <Tooltip
                key={item.label}
                title={collapsed ? item.label : ""}
                placement="right"
              >
                <ListItemButton
                  onClick={() => router.push(item.href)}
                  sx={{
                    borderRadius: 2,
                    mb: 0.5,
                    minHeight: 44,
                    px: collapsed ? 1.5 : 1.5,
                    justifyContent: collapsed ? "center" : "flex-start",
                    bgcolor: isActive
                      ? "rgba(124, 92, 252, 0.15)"
                      : "transparent",
                    color: isActive ? "primary.main" : "text.secondary",
                    "&:hover": {
                      bgcolor: isActive
                        ? "rgba(124, 92, 252, 0.2)"
                        : "rgba(255,255,255,0.04)",
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: collapsed ? "auto" : 36,
                      color: "inherit",
                      justifyContent: "center",
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>
                  {!collapsed && (
                    <ListItemText
                      primary={item.label}
                      sx={{
                        "& .MuiTypography-root": {
                          fontSize: "0.875rem",
                          fontWeight: isActive ? 600 : 400,
                        },
                      }}
                    />
                  )}
                </ListItemButton>
              </Tooltip>
            );
          })}
        </List>

        <Box sx={{ px: 1, pb: 1 }}>
          <ListItemButton
            onClick={() => setCollapsed(!collapsed)}
            sx={{
              borderRadius: 2,
              minHeight: 40,
              px: 1.5,
              justifyContent: collapsed ? "center" : "flex-start",
              color: "text.secondary",
              "&:hover": { bgcolor: "rgba(255,255,255,0.04)" },
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: collapsed ? "auto" : 36,
                color: "inherit",
                justifyContent: "center",
              }}
            >
              {collapsed ? <ChevronRight /> : <ChevronLeft />}
            </ListItemIcon>
            {!collapsed && (
              <ListItemText
                primary="Collapse"
                sx={{
                  "& .MuiListItemText-primary": {
                    fontSize: "0.8rem",
                  },
                }}
              />
            )}
          </ListItemButton>
        </Box>

        <Divider sx={{ borderColor: "rgba(124, 92, 252, 0.1)" }} />

        <Box
          sx={{
            p: collapsed ? 1 : 2,
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            justifyContent: collapsed ? "center" : "flex-start",
          }}
        >
          <Avatar
            src={user?.photoURL ?? undefined}
            sx={{
              width: 36,
              height: 36,
              bgcolor: "primary.main",
              fontSize: "0.9rem",
              flexShrink: 0,
            }}
          >
            {user?.displayName?.[0] ?? user?.email?.[0]?.toUpperCase()}
          </Avatar>
          {!collapsed && (
            <Box sx={{ flex: 1, overflow: "hidden" }}>
              <Typography
                variant="body2"
                color="text.primary"
                noWrap
                sx={{ fontWeight: 600 }}
              >
                {user?.displayName ?? "User"}
              </Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                noWrap
                sx={{ display: "block" }}
              >
                {user?.email}
              </Typography>
            </Box>
          )}
          {!collapsed && (
            <Tooltip title="Sign out">
              <IconButton
                size="small"
                onClick={handleLogout}
                sx={{ color: "text.secondary" }}
              >
                <Logout fontSize="small" />
              </IconButton>
            </Tooltip>
          )}
        </Box>
        {collapsed && (
          <Box sx={{ pb: 1, display: "flex", justifyContent: "center" }}>
            <Tooltip title="Sign out" placement="right">
              <IconButton
                size="small"
                onClick={handleLogout}
                sx={{ color: "text.secondary" }}
              >
                <Logout fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        )}
      </Drawer>

      <Box
        component="main"
        sx={{
          flex: 1,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
