import React from "react";
import { AppBar, Toolbar, Typography, Tooltip, Icon } from "@mui/material";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import { useThemeContext } from "../..//components/context/ThemeContext";
// import SummarizeIcon from '@mui/icons-material/Summarize';


const Header: React.FC = () => {
  const { toggleTheme, mode } = useThemeContext();

  //   const handleSummarizeClick = () => {
  //   // TODO: Define what this button does (e.g., open a summary modal or trigger AI summary)
  //   alert("Summarize feature clicked!");
  // };

  return (
    <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Personal AI Assistant
        </Typography>

        {/* <Tooltip title="Summarize">
          <Icon color="inherit" onClick={handleSummarizeClick} style={{ marginRight: 16 }}>
            <SummarizeIcon />
          </Icon>
        </Tooltip> */}

      <Tooltip title={mode === "light" ? "Dark mode" : "Light mode"}>
          <Icon color="inherit" onClick={toggleTheme}>
            {mode === "light" ? <Brightness4Icon /> : <Brightness7Icon />}
          </Icon>
        </Tooltip>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
