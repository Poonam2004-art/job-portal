import { Box, Grid, TextField, Pagination, Button } from "@mui/material";
import JobCard from "../components/JobCard";
import Filters from "../components/Filters";
import JobImage from "../assets/job1.png";

export const jobs = [
{
id:1,
title:"Frontend Developer",
company:"Google",
location:"Remote",
description:"Frontend Developers create user-facing interfaces using HTML, CSS and JavaScript.",
applyLink:"https://careers.google.com/"
},
{
id:2,
title:"Backend Developer",
company:"Amazon",
location:"Bangalore",
description:"Backend developers handle server-side logic and APIs.",
applyLink:"https://amazon.jobs/"
},
{
id:3,
title:"Full Stack Developer",
company:"Infosys",
location:"Pune",
description:"Full Stack developers work on both frontend and backend.",
applyLink:"https://www.infosys.com/careers/"
},
{
id:4,
title:"React Developer",
company:"TCS",
location:"Mumbai",
description:"React developers build modern UI applications.",
applyLink:"https://www.tcs.com/careers"
},
{
id:5,
title:"Software Engineer",
company:"Wipro",
location:"Hyderabad",
description:"Software engineers design and maintain applications.",
applyLink:"https://careers.wipro.com/"
},
{
id:6,
title:"UI/UX Designer",
company:"Microsoft",
location:"Delhi",
description:"UI/UX designers create visually appealing interfaces.",
applyLink:"https://careers.microsoft.com/"
},
{
id:7,
title:"Data Analyst",
company:"IBM",
location:"Chennai",
description:"Data analysts analyze data and provide insights.",
applyLink:"https://www.ibm.com/employment/"
},
{
id:8,
title:"AI / ML Engineer",
company:"Accenture",
location:"Noida",
description:"AI engineers develop machine learning models.",
applyLink:"https://www.accenture.com/in-en/careers"
}
];

export default function Jobs(){

return(

<Box sx={{p:3, background:"#eef2f6", minHeight:"100vh"}}>

{/* SEARCH BAR */}

<Box sx={{display:"flex", gap:2, mb:4}}>

<TextField
fullWidth
placeholder="Job Title, Company, or skills"
/>

<Button
variant="contained"
sx={{
background:"#2e7d32",
"&:hover":{background:"#1b5e20"}
}}
>
Search
</Button>

</Box>

{/* MAIN GRID */}

<Grid container spacing={4}>

{/* LEFT SIDE */}

<Grid item xs={12} md={3}>

<Filters/>

<Box sx={{mt:4, textAlign:"center"}}>

<img
src={JobImage}
alt="job"
style={{
width:"100%",
maxWidth:"320px"
}}
/>

</Box>

</Grid>

{/* RIGHT SIDE JOBS */}

<Grid item xs={12} md={9}>

<Grid container spacing={3}>

{jobs.map((job)=>(
<Grid item xs={12} sm={6} md={6} key={job.id}>
<JobCard job={job}/>
</Grid>
))}

</Grid>

{/* PAGINATION */}

<Box sx={{display:"flex", justifyContent:"center", mt:4}}>
<Pagination count={3} color="primary"/>
</Box>

</Grid>

</Grid>

</Box>

)
}