import React, { useState } from 'react'
import {Typography, AppBar, Box, Toolbar, IconButton} from '@mui/material'
import DehazeIcon from '@mui/icons-material/Dehaze';
import HistoryIcon from '@mui/icons-material/History';
import SideMenu from './SideMenu';
import { useSearchParams } from 'react-router-dom';

function Header({onToggle}) {
    const[open,setOpen]=useState(false)
    const handleToggle=()=>{
        open===false?setOpen(true):setOpen(false)
    }
  return (
    <div>
        <Box>
      <AppBar sx={{position:'static',maxHeight:'40px'}}>
                                  <Toolbar>
                                    <IconButton size='large' edge='start' color='inherit' aria-label='menu' sx={{mr:2,marginBottom:'20px'}} onClick={()=>onToggle(true)}>
                                        <DehazeIcon/>
                                        {/* <SideMenu props={open}/>  */}
                                    </IconButton>
                                    <Typography variant='h5' sx={{marginBottom:'20px'}}>Standard</Typography>
                                    <IconButton size='large' edge='end' color='inherit' aria-label='history' sx={{mr:2,marginBottom:'20px'}}>
                                        <HistoryIcon/>
                                    </IconButton>
                                  </Toolbar>
                                  
                               </AppBar>
                               </Box>
                              
    </div>
  )
}

export default Header
