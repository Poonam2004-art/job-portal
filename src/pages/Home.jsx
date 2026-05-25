import { Box, Typography, Button } from "@mui/material";
import WorkImage from "../assets/job.png";
import { useNavigate } from "react-router-dom";

export default function Home(){

const navigate = useNavigate();

return(

<Box
sx={{
minHeight:"90vh",
background:"#f4fff6",
display:"flex",
alignItems:"center",
justifyContent:"center",
p:5
}}
>

<Box
sx={{
display:"flex",
alignItems:"center",
justifyContent:"space-between",
maxWidth:"1100px",
width:"100%"
}}
>

{/* LEFT TEXT */}

<Box>

<Typography
variant="h3"
fontWeight="bold"
sx={{color:"#1b5e20"}}
>
Find Your Dream Job
</Typography>

<Typography
sx={{mt:2,color:"#555"}}
>
Search thousands of jobs from top companies
</Typography>

<Button
variant="contained"
sx={{
mt:3,
background:"#2e7d32",
"&:hover":{background:"#1b5e20"}
}}
onClick={()=>navigate("/jobs")}
>
Browse Jobs
</Button>

</Box>

{/* RIGHT IMAGE */}

<Box>

<img
src={WorkImage}
alt="job"
style={{
width:"420px"
}}
/>

</Box>

</Box>

</Box>

)

}