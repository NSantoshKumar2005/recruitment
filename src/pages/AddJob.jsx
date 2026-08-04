import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function AddJob() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    jobType: "",
    salary: "",
    experience: "",
    qualification: "",
    image: "",
    description: "",
    skills: ""
  });

  function handleChange(e) {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  }

  async function handleSubmit(e) {

    e.preventDefault();

    const newJob = {
      ...formData,
      salary: Number(formData.salary),
      skills: formData.skills
        .split(",")
        .map(skill => skill.trim())
    };

    await api.post(
      "/jobs",
      newJob
    );

    navigate("/jobs");

  }

  return (

    <div className="form-container">

      <h2>Add New Job</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="title"
          placeholder="Job Title"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="company"
          placeholder="Company Name"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="location"
          placeholder="Location"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="jobType"
          placeholder="Job Type (Full-Time / Internship)"
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="salary"
          placeholder="Salary"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="experience"
          placeholder="Experience"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="qualification"
          placeholder="Qualification"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="image"
          placeholder="Company Logo / Image URL"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="skills"
          placeholder="Skills (Comma Separated)"
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Job Description"
          onChange={handleChange}
          required
        />

        <button className="submit-btn">
          Add Job
        </button>

      </form>

    </div>

  );

}

export default AddJob;