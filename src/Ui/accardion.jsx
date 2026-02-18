import { Accordion , AccordionDetails, AccordionSummary, Typography  } from "@mui/material";
import { ChevronDown, MousePointerClick } from "lucide-react";

export default function Accardion({title , text}){
   
   return(
      
      <div>
      <Accordion  className="!bg-gray-800">
        <AccordionSummary
          aria-controls="panel1-content"
          id="panel1-header"
           className="bg-gray-800"
        >
          <Typography component="span" className="flex pl-[5px] text-gray-300 ">{title}
            <MousePointerClick className="absolute right-5" />
          </Typography>
        </AccordionSummary>
        <AccordionDetails className="bg-gray-800 text-gray-400 !text-[13px]">
         {text}
        </AccordionDetails>
      </Accordion>
      
    </div>
   );
}