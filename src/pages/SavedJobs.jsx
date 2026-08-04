import {
  useDispatch,
  useSelector
} from "react-redux";

import {
  removeSavedJob
} from "../features/savedJobsSlice";

function SavedJobs() {

  const dispatch = useDispatch();

  const savedJobs = useSelector(
    state => state.savedJobs
  );

  return (

    <div className="favorites-container">

      <h1 className="page-title">
        Saved Jobs
      </h1>

      {

        savedJobs.length === 0 ? (

          <div className="empty-favorites">

            <h2>
              No Saved Jobs
            </h2>

            <p>
              Save jobs from the Jobs page.
            </p>

          </div>

        ) : (

          <div className="favorites-grid">

            {

              savedJobs.map(job => (

                <div
                  key={job.id}
                  className="favorite-card"
                >

                  <img
                    src={job.image}
                    alt={job.title}
                  />

                  <div className="favorite-content">

                    <h2>
                      {job.title}
                    </h2>

                    <p>
                      🏢 {job.company}
                    </p>

                    <p>
                      📍 {job.location}
                    </p>

                    <p>
                      💼 {job.jobType}
                    </p>

                    <p>
                      💰 ₹ {job.salary}
                    </p>

                    <button
                      onClick={() =>
                        dispatch(
                          removeSavedJob(job.id)
                        )
                      }
                    >
                      Remove
                    </button>

                  </div>

                </div>

              ))

            }

          </div>

        )

      }

    </div>

  );

}

export default SavedJobs;