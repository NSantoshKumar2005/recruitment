import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addSavedJob } from "../features/savedJobsSlice";

function JobCard({ job, onDelete }) {

  const dispatch = useDispatch();

  return (
    <div className="card">

      <img
        src={job.image}
        alt={job.title}
      />

      <h3>{job.title}</h3>

      <p>
        <strong>Company:</strong> {job.company}
      </p>

      <p>
        <strong>Location:</strong> {job.location}
      </p>

      <p>
        <strong>Type:</strong> {job.jobType}
      </p>

      <p>
        <strong>Salary:</strong> ₹{job.salary}
      </p>

      <div className="card-actions">

        <Link
          className="view-btn"
          to={`/jobs/${job.id}`}
        >
          View
        </Link>

        <Link
          className="edit-btn"
          to={`/edit-job/${job.id}`}
        >
          Edit
        </Link>

        <button
          className="delete-btn"
          onClick={() => onDelete(job.id)}
        >
          Delete
        </button>

        <button
          className="submit-btn"
          onClick={() =>
            dispatch(addSavedJob(job))
          }
        >
          Save Job
        </button>

      </div>

    </div>
  );
}

export default JobCard;