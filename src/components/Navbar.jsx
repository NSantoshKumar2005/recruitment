import { Link } from "react-router-dom";

function Navbar() {

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  return (
    <nav>

      <Link to="/">
        Home
      </Link>

      <Link to="/jobs">
        Jobs
      </Link>

      <Link to="/saved-jobs">
        Saved Jobs
      </Link>

      {user && (
        <Link to="/add-job">
          Add Job
        </Link>
      )}

      {!user && (
        <>
          <Link to="/register">
            Register
          </Link>

          <Link to="/login">
            Login
          </Link>
        </>
      )}

      {user && (
        <Link to="/logout">
          Logout
        </Link>
      )}

    </nav>
  );
}

export default Navbar;