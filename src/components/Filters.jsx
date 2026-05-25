import { Box, Typography, Checkbox, FormControlLabel } from "@mui/material";

export default function Filters(){

return(

<Box sx={{p:3, background:"#fff", borderRadius:3}}>

<Typography variant="h6" mb={2}>
Location
</Typography>

<FormControlLabel control={<Checkbox/>} label="India"/>
<FormControlLabel control={<Checkbox/>} label="London"/>
<FormControlLabel control={<Checkbox/>} label="New York"/>

</Box>

)

}