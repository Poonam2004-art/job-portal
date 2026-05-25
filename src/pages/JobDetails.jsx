import { Box, Typography, Button } from "@mui/material";
import { useParams } from "react-router-dom";
import { jobs } from "./Jobs";

export default function JobDetails(){

const { id } = useParams();

const job = jobs.find(j => j.id === parseInt(id));

return(

<Box sx={{p:4}}>

<Typography variant="h4" fontWeight="bold">
{job.title}
</Typography>

<Typography color="text.secondary">
{job.company}
</Typography>

<Typography sx={{mt:1}}>
Location: {job.location}
</Typography>

<Typography variant="h6" sx={{mt:3}}>
Job Description
</Typography>

<Typography sx={{mt:1}}>
{job.description}
</Typography>

<Button
variant="contained"
sx={{
mt:3,
background:"#2e7d32",
borderRadius:"8px",
px:3,
fontWeight:"bold",
"&:hover":{
background:"#1b5e20"
}
}}
onClick={()=>window.open(job.applyLink,"_blank")}
>
Apply Now
</Button>

</Box>

)
}