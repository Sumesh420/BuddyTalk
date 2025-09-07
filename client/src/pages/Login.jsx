import { Avatar, Button, Container, IconButton, Paper, Stack, TextField, Typography } from '@mui/material'
import React,{useState} from 'react'
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import { VisuallyHiddenInput } from '../components/styles/StyledComponent';
import {useFileHandler, useInputValidation} from "6pp"
import { usernameValiidator } from '../utils/validator';
export default function Login() {
    const [isLogin,setIsLogin]=useState(true)

    const name=useInputValidation("")
    const password=useInputValidation("")
    const username=useInputValidation("",usernameValiidator)
    const bio=useInputValidation("")
    const avatar=useFileHandler("single")
    function toggleLogin(){
        setIsLogin(prev=>!prev);
    }  
    
    return (
   <Container
   component={"main"}
   maxWidth={"xs"}
   sx={{
     height:"100vh",
    display:"flex",
    justifyContent:"center",
    alignItems:"center"
   
   }}
   >
    <Paper
    elevation={3}
    sx={{
        padding:4,
        display:"flex",
        flexDirection:"column",
        alignItems:"center"
    }}
    >
         {isLogin ? (<>
    <Typography variant="h5">Login</Typography>
    <form
    style={{
        width:"100%",
        marginTop:"1rem"
    }}
    >
        <TextField required fullWidth label="username" variant="outlined" margin="normal" value={username.value} onChange={username.changeHandler}/>
        {username.error&&(
            <Typography color={"error"} variant={"caption"}>{username.error}</Typography>
        )}
        <TextField required fullWidth label="password" variant="outlined" type="password" margin="normal" value={password.value} onChange={password.changeHandler}/>
        <Button
        variant="contained"
    color="primary"
    type="submit"
    fullWidth
        >Login</Button>
        <Typography textAlign={"center"} m={"1rem"}>OR</Typography>
<Button variant="text" fullWidth onClick={toggleLogin}>Sign Up Instead</Button>
    </form>
    </> ) 
     :
     (
    <>
     <Typography variant="h5">Sign Up</Typography>
    <form
    style={{
        width:"100%",
        marginTop:"1rem"
    }}
    >
        <Stack position="relative" width={"10rem"} margin={"auto"}>
            <Avatar sx={{
                height:"10rem",
                width:"10rem",
                objectFit:"contain"
            }}
            src={avatar.preview}
            />
            <IconButton
             sx={{
                position:"absolute",
                right:0,
                bottom:0,
                color:"white",
                bgcolor:"rgba(0,0,0,0.5)",
                ":hover":{
                    bgcolor:"rgba(0,0,0,0.7)"
                }
               
             }}
              component="label"
             >
                <CameraAltIcon/>
                <VisuallyHiddenInput type="file" onChange={avatar.changeHandler}/>
            </IconButton>
        </Stack>
        {avatar.error  && (

            <Typography variant="caption" color="error" display={"block"} width={"fit-content"} m={"1rem auto"}>
                {avatar.error}
            </Typography>
        )}
        <TextField required fullWidth label="name" variant="outlined" margin="normal" value={name.value} onChange={name.changeHandler}/>
        <TextField required fullWidth label="bio" variant="outlined" margin="normal" value={bio.value}  onChange={bio.changeHandler}/>
        <TextField required fullWidth label="username" variant="outlined" margin="normal" value={username.value}  onChange={username.changeHandler}/>
        <TextField required fullWidth label="password" variant="outlined" type="password" margin="normal" value={password.changeHandler}/>
        <Button
        variant="contained"
        margin="normal"
    color="primary"
    type="submit"
    fullWidth
        >Sign Up</Button>
        <Typography textAlign={"center"} m={"1rem"}>OR</Typography>
<Button variant="text" fullWidth onClick={toggleLogin}>Login</Button>
    </form>
    </>
    )
    
    }
    </Paper>
   </Container>
  )
}
