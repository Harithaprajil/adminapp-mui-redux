import * as React from "react";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PeopleIcon from "@mui/icons-material/People";
import CategoryIcon from "@mui/icons-material/Category"; // Import category icon
import Link from "next/link";
import ExitToAppIcon from '@mui/icons-material/ExitToApp';



export const mainListItems = (


  <React.Fragment>
    <ListItemButton component={Link} href="/dashboard">
      <ListItemIcon>
        <DashboardIcon />
      </ListItemIcon>
      <ListItemText primary="Dashboard" />
    </ListItemButton>

    <ListItemButton component={Link} href="/products">
      <ListItemIcon>
        <ShoppingCartIcon />
      </ListItemIcon>
      <ListItemText primary="Products" />
    </ListItemButton>

    <ListItemButton component={Link} href="/categories">
      <ListItemIcon><CategoryIcon /></ListItemIcon>
      <ListItemText primary="Categories" />
    </ListItemButton>



    <ListItemButton component={Link} href="/logout">
      <ListItemIcon>
        <ExitToAppIcon />
      </ListItemIcon>
      <ListItemText primary="Logout" />
    </ListItemButton>


  </React.Fragment>
);
