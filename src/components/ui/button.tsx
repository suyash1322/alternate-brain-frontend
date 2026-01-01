interface ButtonProps {
    variant : "primary" | "secondary";
    size : "sm" | "md" | "lg";  
    text : string;
    startIcon? : any;
    endIcon? : any;
    onClick: () => void;
}


export const Button = (props: ButtonProps) => {
    retunr <button></button>
}
<Button variant = "primary" size = "md" onClick = {()=>{}} text = {"asbdasdw"} startIcon={"+"} />