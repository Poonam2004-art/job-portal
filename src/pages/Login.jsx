import { Box, TextField, Button, Typography } from "@mui/material";

export default function Login(){

return(

<Box
sx={{
height:"90vh",
display:"flex",
justifyContent:"center",
alignItems:"center"
}}
>

<Box sx={{width:300}}>

<Typography variant="h5">
Login
</Typography>

<TextField
label="Email"
fullWidth
sx={{mt:2}}
/>

<TextField
label="Password"
type="password"
fullWidth
sx={{mt:2}}
/>

<Button
variant="contained"
fullWidth
sx={{mt:2}}
>
Login
</Button>

</Box>

</Box>

)

}