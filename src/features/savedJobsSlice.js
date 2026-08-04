import { createSlice } from "@reduxjs/toolkit";

const savedJobsSlice = createSlice({
  name: "savedJobs",

  initialState:
    JSON.parse(localStorage.getItem("savedJobs")) || [],

  reducers: {
    addSavedJob: (state, action) => {

      const exists = state.find(
        (job) => job.id === action.payload.id
      );

      if (!exists) {

        state.push(action.payload);

        localStorage.setItem(
          "savedJobs",
          JSON.stringify(state)
        );

        alert("Job saved successfully.");
      } else {

        alert("Job already exists in Saved Jobs.");

      }
    },

    removeSavedJob: (state, action) => {

      const updatedJobs = state.filter(
        (job) => job.id !== action.payload
      );

      localStorage.setItem(
        "savedJobs",
        JSON.stringify(updatedJobs)
      );

      return updatedJobs;
    },
  },
});

export const {
  addSavedJob,
  removeSavedJob,
} = savedJobsSlice.actions;

export default savedJobsSlice.reducer;