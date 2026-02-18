import Card from "./Ui/card";
import Header from "./compnents/header";
import img01 from "./assets/image/coffee.webp";
import img02 from "./assets/image/latte.webp";
import img03 from "./assets/image/bubble_t.webp";
import img04 from "./assets/image/ice_coffee.webp";
import { Box, Button } from "@mui/material";
import Footer from "./compnents/footer";

export default function App (){
 return (<>
  <Header/>
  <Box className="flex flex-wrap gap-[70px] justify-center my-[80px] pl-[5px] md:gap-[60px] ">
    <Card title={"Coffee"} image={img01} text={"Coffee Fragrance Oil – 1L – Opens with the unmistakable scent of roasted Arabica beans – mimicking the scent of a warm latte or fresh espresso."}/>

    <Card title={"Latte"} image={img02} text={"Our dark, rich espresso balanced with steamed milk and a light layer of foam. A perfect milk-forward warm-up."}/>

    <Card title={"Bubble Tea"} image={img03} text={"Starbucks recently introduced a version of bubble tea as part of their summer menu in the US. Instead of traditional tapioca pearls, they feature raspberry-flavored popping pearls."}/>

    <Card title={"Ice Coffee"} image={img04} text={"Cold coffee is a refreshing beverage made by chilling coffee, often with milk, ice, or both. It can be made by brewing coffee hot and then cooling it, or by brewing it cold, like with cold brew."}/>
    

    <Button variant="outlined" > more ...</Button>
    
  </Box>


  <Footer/>
  </>
 );
}
