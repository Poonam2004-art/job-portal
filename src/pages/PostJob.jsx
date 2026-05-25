import { Box, TextField, Button } from "@mui/material";

export default function PostJob(){

return(

<Box sx={{p:4,maxWidth:500}}>

<TextField label="Job Title" fullWidth sx={{mb:2}}/>

<TextField label="Company Name" fullWidth sx={{mb:2}}/>

<TextField label="Location" fullWidth sx={{mb:2}}/>

<TextField
label="Job Description"
multiline
rows={4}
fullWidth
sx={{mb:2}}
/>

<Button variant="contained">
Post Job
</Button>

</Box>

)

}