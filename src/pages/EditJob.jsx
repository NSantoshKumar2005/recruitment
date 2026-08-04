import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

function EditJob() {

  const { id } = useParams();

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

  useEffect(() => {
    getJob();
  }, []);

  async function getJob() {

    try {

      const response = await api.get(
        `/jobs/${id}`
      );

      setFormData({
        ...response.data,
        skills: response.data.skills.join(", ")
      });

    } catch (error) {

      console.log(error);

    }

  }

  function handleChange(e) {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  }

  async function handleSubmit(e) {

    e.preventDefault();

    const updatedJob = {
      ...formData,
      salary: Number(formData.salary),
      skills: formData.skills
        .split(",")
        .map(skill => skill.trim())
    };

    await api.put(
      `/jobs/${id}`,
      updatedJob
    );

    navigate("/jobs");

  }

  return (

    <div className="form-container">

      <h2>Edit Job</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="company"
          value={formData.company}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="location"
          value={formData.location}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="jobType"
          value={formData.jobType}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="salary"
          value={formData.salary}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="experience"
          value={formData.experience}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="qualification"
          value={formData.qualification}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="image"
          value={formData.image}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="skills"
          value={formData.skills}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <button className="submit-btn">
          Update Job
        </button>

      </form>

    </div>

  );

}

export default EditJob;