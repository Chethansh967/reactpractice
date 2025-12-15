import { Drawer,Box,Paper, List, ListItem, ListItemButton, ListItemIcon, ListItemText,Popover,Typography, Button } from '@mui/material'
import CalculateIcon from '@mui/icons-material/Calculate';
import React from 'react'

function SideMenu({props}) {
  return (
    <div>
      <Box onClick={props} component={Paper} sx={{
                               position:'absolute',
                              // left:0,
                              //top:0,
                              // bottom:0,
                               width:'150px',
                               height:'470px',
                               backgroundColor:'inherit',
                               borderRight:'1px solid #db0303ff',
                               p:1,
                               display:'flex',
                               offset:'10px'
                          }}>
                              <Box sx={{display:'flex',alignItems:'center',mb:1}}>
                                  <CalculateIcon fontSize='small' sx={{mr:1}}></CalculateIcon>
                                  <strong>menu</strong>
                              </Box>
                              <Button>Standard</Button>
      
                          </Box>
    </div>
  )
}

export default SideMenu
