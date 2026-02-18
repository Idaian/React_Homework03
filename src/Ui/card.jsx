import { Box, Button, CardActions, CardContent, CardMedia, Card as CD, Typography } from "@mui/material";
import { ShoppingCart } from "lucide-react";
 
export default function Card({image , title , text}){
    return(
      
        <CD className="max-w-[300px] w-[260px] ">
      <CardMedia
        className="h-[140px]"
        image={image}
      />
      <CardContent >
        <Typography gutterBottom variant="h5" component="div">
          <Box className="flex justify-between">
            <p>
              {title}
            </p>
            <ShoppingCart className="size-5 mt-1 mr-1 text-gray-700 hover:text-gray-500 cursor-pointer" />

          </Box>
        </Typography>
        <Typography variant="body2" className="text-gray-500">
          {text}
        </Typography>
      </CardContent>
      
    </CD>

    );
}