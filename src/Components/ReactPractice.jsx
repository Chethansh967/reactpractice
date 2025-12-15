import React, { useState } from 'react'
import {Table,TableContainer,TableHead,TableCell, Paper, TableRow, TableBody,Button,TextField, Typography, AppBar, Box, Toolbar, IconButton, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText} from '@mui/material'
import Header from './Header'
import SideMenu from './SideMenu'
import CalculateIcon from '@mui/icons-material/Calculate';


function ReactPractice() {
    const[open,setOpen]=useState(false)
    const handleToggle=(result)=>{
       setOpen(result)
    }
    const handleClose=()=>{
        setOpen(false)
    }
  return (
    <div>
        <div>
            <TableContainer component={Paper} sx={{maxWidth:'335px',display:'flex',margin:'40px 0px 0px 575px'}}>
                {open && <SideMenu onMessage={handleClose}/>
                    // <Box onClick={handleClose} component={Paper} sx={{
                    //      position:'absolute',
                    //     // left:0,
                    //     //top:0,
                    //     // bottom:0,
                    //      width:'150px',
                    //      height:'470px',
                    //      backgroundColor:'inherit',
                    //      borderRight:'1px solid #db0303ff',
                    //      p:1,
                    // }}>
                    //     <Box sx={{display:'flex',alignItems:'center',mb:1}}>
                    //         <CalculateIcon fontSize='small' sx={{mr:1}}></CalculateIcon>
                    //         <strong>menu</strong>
                    //     </Box>
                    //     <Button>Standard</Button>

                    // </Box>
                }
                <Table sx={{borderCollapse: "collapse","& td, & th": { border: 0 }}}>
                    <TableHead>
                        <TableRow>
                            <TableCell>
                               <Header onToggle={handleToggle}/>
                            </TableCell>
                        </TableRow>
                    </TableHead>
                   <TableBody>
                    <TableRow>
                        <TableCell>
                        <TextField type='number' sx={{width:'300px',height:'50px'}} disabled/>
                        </TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell sx={{py:1.5}}>
                            <Button variant='contained'>%</Button>
                            <Button variant='contained' sx={{marginLeft:'10px'}}>CE</Button>
                            <Button variant='contained' sx={{marginLeft:'10px'}}>C</Button>
                            <Button variant='contained' sx={{marginLeft:'10px'}}>BACK</Button>
                            </TableCell>
                    </TableRow>
                    <TableRow>
                            <TableCell sx={{py:1.5}}>
                            <Button variant='contained'>1/x</Button>
                            <Button variant='contained' sx={{marginLeft:'10px'}}>x^2</Button>
                            <Button variant='contained' sx={{marginLeft:'10px'}}>2</Button>
                            <Button variant='contained' sx={{marginLeft:'10px'}}>/</Button>
                            </TableCell>
                    </TableRow>
                    <TableRow>
                            <TableCell sx={{py:1.5}}>
                            <Button variant='contained'>7</Button>
                            <Button variant='contained' sx={{marginLeft:'10px'}}>8</Button>
                            <Button variant='contained' sx={{marginLeft:'10px'}}>9</Button>
                            <Button variant='contained' sx={{marginLeft:'10px'}}>*</Button>
                            </TableCell>
                    </TableRow>
                    <TableRow>
                            <TableCell sx={{py:1.5}}>
                            <Button variant='contained'>4</Button>
                            <Button variant='contained' sx={{marginLeft:'10px'}}>5</Button>
                            <Button variant='contained' sx={{marginLeft:'10px'}}>6</Button>
                            <Button variant='contained' sx={{marginLeft:'10px'}}>-</Button>
                            </TableCell>
                    </TableRow>
                    <TableRow>
                            <TableCell sx={{py:1.5}}>
                            <Button variant='contained'>1</Button>
                            <Button variant='contained' sx={{marginLeft:'10px'}}>2</Button>
                            <Button variant='contained' sx={{marginLeft:'10px'}}>3</Button>
                            <Button variant='contained' sx={{marginLeft:'10px'}}>+</Button>
                            </TableCell>
                    </TableRow>
                    <TableRow>
                            <TableCell sx={{py:1.5}}>
                            <Button variant='contained'>+/-</Button>
                            <Button variant='contained' sx={{marginLeft:'10px'}}>0</Button>
                            <Button variant='contained' sx={{marginLeft:'10px'}}>.</Button>
                            <Button variant='contained' sx={{marginLeft:'10px'}}>=</Button>
                            </TableCell>
                    </TableRow>
                   </TableBody>
                </Table>
            </TableContainer>
        </div>
      </div>
  )
}

export default ReactPractice
