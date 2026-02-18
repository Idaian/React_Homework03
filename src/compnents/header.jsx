import { Box, Button, Divider, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText } from "@mui/material";
import { AlignRight, Codesandbox, House, MapPin, ShoppingBag } from "lucide-react";
import * as React from 'react';
export default function Header(){
      const [open, setOpen] = React.useState(false);

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };


    return ( 


    <Box className="bg-gray-800 shadow-md flex justify-between w-full h-[60px]   p-[10px_15px]">
        <Box>
            <Codesandbox className="font-mono text-[25px] text-gray-300 size-9" />
        </Box>
        <Box className="hidden md:flex">
            <List className=" flex overflow-hidden items-center  h-full">
              
            <ListItem className="m-[8px] hover:text-gray-600 cursor-pointer text-gray-300 flex gap-2 ">  <House className="size-5"/> <p>Home</p></ListItem>
            
            <ListItem className="m-[8px] hover:text-gray-600 cursor-pointer text-gray-300 flex gap-2 "><ShoppingBag className="size-5" /> Shop</ListItem>
            <ListItem className="m-[8px] hover:text-gray-600 cursor-pointer text-gray-300 flex gap-2 "><MapPin  className="size-5" /> Location</ListItem>

        </List>
        </Box>

        <Box className="md:hidden">
      <Box  onClick={toggleDrawer(true)}>    <AlignRight className="size-7 mt-[5px] text-gray-300 cursor-pointer " /></Box>
      <Drawer open={open}  onClose={toggleDrawer(false)}>
        <List className="w-[200px] overflow-hidden items-center bg-gray-700 h-full">
            <ListItem className="m-[8px]  text-gray-300 flex  gap-2 ">   <ListItemText>Codesandbox</ListItemText></ListItem>
            
        <hr className="h-[0px] mx-[5px] mb-[30px] bg-slate-800"/>
            <ListItem className="m-[8px] hover:text-gray-600 cursor-pointer text-gray-300 flex gap-2 ">  <House className="size-5"/> <p>Home</p></ListItem>
            
            <ListItem className="m-[8px] hover:text-gray-600 cursor-pointer text-gray-300 flex gap-2 "><ShoppingBag className="size-5" /> Shop</ListItem>
            <ListItem className="m-[8px] hover:text-gray-600 cursor-pointer text-gray-300 flex gap-2 "><MapPin  className="size-5" /> Location</ListItem>

        </List>
      </Drawer>
    </Box>
    </Box>);
}