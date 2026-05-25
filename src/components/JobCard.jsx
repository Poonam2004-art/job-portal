import "./JobCard.css";
import { useNavigate } from "react-router-dom";

export default function JobCard({ job }) {

const navigate = useNavigate();

return (

<div className="job-card">

<div className="job-left">

<div className="job-info">

<p style={{color:"#1976d2"}}>{job.company}</p>

<h3 onClick={()=>navigate(`/job/${job.id}`)}>
{job.title}
</h3>

<p className="job-type">Full-time</p>

</div>

</div>

<div className="job-right">

<p className="location"> {job.location}</p>

<p className="date">⏱ 2026-02-16</p>

</div>

</div>

);
}