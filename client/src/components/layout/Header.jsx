import { AppBar, Box, IconButton, Toolbar, Tooltip, Typography } from '@mui/material'
import {Menu as MenuIcon,Search as SearchIcon,Add as AddIcon,Group as GroupIcon,Notifications as NotificationIcon,Logout as LogoutIcon} from "@mui/icons-material"
import { orange } from "../constants/color"
import { useNavigate } from 'react-router-dom'
const Header=()=> {
  const navigate=useNavigate
  function handleMobile(){
    console.log("Handle Mobile")
  }
  function searchHandler(){
    console.log("Search Handler is here")
  }
  function openNewGroup(){
    console.log("New Group Opened")
  }
  function navigateToGroups(){
    navigate("/groups")
  }
  function openNotifications(){
    console.log("Notifications opened")
  }
  function logoutHandler(){
    console.log("LoggedOut Instantly")
  }
  return (
    <>
    <Box sx={{flexGrow:1}} height={"4rem"}>
      <AppBar position="static" sx={{bgcolor:orange}}>
      <Toolbar>
        <Typography variant="h5" sx={{display:{xs:"none",sm:"block"}}}>BuddyTalk</Typography>
        <Box sx={{display:{xs:"block",sm:"none"}}}>
          <IconButton color="inherit" onClick={handleMobile}>
            <MenuIcon/>
          </IconButton>
        </Box>
        <Box sx={{flexGrow:1}}/>
        <Box>
          <IconBtn title="Search" icon={<SearchIcon/>} onClick={searchHandler}/>
          <IconBtn title="New Group" icon={<AddIcon/>} onClick={openNewGroup}/>
          <IconBtn title="Manage Groups" icon={<GroupIcon/>} onClick={navigateToGroups} />
          <IconBtn title="Notifications" icon={<NotificationIcon/>} onClick={openNotifications}/>
          <IconBtn title="Instant Logout" icon={<LogoutIcon/>} onClick={logoutHandler} />
        </Box>
      </Toolbar>
      </AppBar>
    </Box>
    </>
  )
}
const IconBtn=({title,icon,onClick})=>{
  return <Tooltip title={title}>
    <IconButton color="inherit" size="large" onClick={onClick}>
      {icon}
    </IconButton>
  </Tooltip>
}
export default Header