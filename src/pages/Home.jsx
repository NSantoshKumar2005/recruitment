import { Link } from "react-router-dom";

function Home() {
  return (
    <div>

      <h1>Recruitment Management System</h1>

      <p>
        Find your dream job or hire the best candidates with ease.
      </p>

      <br />

      <Link
        to="/jobs"
        className="add-btn"
      >
        Explore Jobs
      </Link>

    </div>
  );
}

export default Home;