import React from "react";
import { Drawer, List, ListItem, ListItemText, Button, Divider, useTheme, ListItemButton } from "@mui/material";

interface SidebarProps {
  threads: string[];
  onSelectThread: (threadId: string) => void;
  onNewChat: () => void;
  open: boolean;
}

const drawerWidth = 240;

const Sidebar: React.FC<SidebarProps> = ({ threads, onSelectThread, onNewChat, open }) => {
  const theme = useTheme();

  return (
    <Drawer
      variant="persistent"
      anchor="left"
      open={open}
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          bgcolor: theme.palette.background.paper,
          color: theme.palette.text.primary,
        },
      }}
    >
      <Button variant="contained" color="primary" onClick={onNewChat} sx={{ mt: 10 }}>
        + New Chat
      </Button>
      <Divider />
      <List>
        {threads.map((thread, index) => (
          <ListItem key={index} disablePadding>
            <ListItemButton onClick={() => onSelectThread(thread)}>
              <ListItemText primary={thread} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
};

export default Sidebar;
