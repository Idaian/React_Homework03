import Accardion from "../Ui/accardion";



export default function Footer(){
    return(
         <div className=" p-[0px_21px_40px] flex flex-col gap-3">
         <Accardion text={"Lorem ipsum dolor sit, amet consectetur adipisicing elit. Repellat porro fugit veniam dolore aliquam, reiciendis."} title={"About"}/>
         
         <Accardion text={"Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto doloribus tempore corporis, esse ea quo."} title={"Media"}/>
         </div>
         
    );
}