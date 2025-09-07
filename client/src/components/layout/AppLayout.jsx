import React from 'react'
import Header from './Header'
import { Grid } from '@mui/material'
import Title from '../shared/Title'

const AppLayout = (WrrapedComponent) => {
  return (props)=>{
    return (
        <>
        <Title/>
        <Header/>
        <Grid container width={"100vw"} height={"calc(100vh - 4rem)"}>
            <Grid item minWidth={"30vw"} sm={4} md={3} lg={3} sx={{
                display:{xs:"none",sm:"block"}
            }} height={"100%"}>
                 Head
            </Grid>
            <Grid item minWidth={"40vw"} xs={12} sm={8} md={5} lg={6} sx={{
                
            }}  height={"100%"} bgcolor="primary.main">
               <WrrapedComponent {...props}/>
            </Grid>
            <Grid item minWidth={"30vw"} md={4} lg={3} sx={{
                display:{xs:"none",md:"block"}
            }} height={"100%"}> <div>Footer</div></Grid>
        </Grid>
           
           
           
        </>
    )
  }
}

export default AppLayout
