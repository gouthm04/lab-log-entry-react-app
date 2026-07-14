import axios from "axios";
import React, { useState } from "react";

const AddLog = () => {
  const [input, changeInput] = useState({
    name: "",
    dept: "",
    sem: "",
    course: "",
    sysno: "",
    logInTime: "",
    logOutTime: "",
    date: "",
  });

  const inputHandler = (event) => {
    changeInput({
      ...input,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = () => {
  axios
    .post("http://localhost:3000/add-log", input)
    .then((response) => {
      alert("Log Submitted Successfully!");
      console.log(response.data);
    })
    .catch((error) => {
      console.log(error);
      alert("Failed to submit log.");
    });
};

  return (
    <>
    <div className="container mt-4">
      <div className="row">
        <div className="col-12">
          <div className="row g-3">
            <div className="col-12 col-sm-6">
              <label className="form-label">Name</label>
              <input
                type="text"
                className="form-control"
                name="name"
                value={input.name}
                onChange={inputHandler}
              />
            </div>

            <div className="col-12 col-sm-6">
              <label className="form-label">Department</label>
              <input
                type="text"
                className="form-control"
                name="dept"
                value={input.dept}
                onChange={inputHandler}
              />
            </div>

            <div className="col-12 col-sm-6">
              <label className="form-label">Semester</label>
              <input
                type="number"
                className="form-control"
                name="sem"
                value={input.sem}
                onChange={inputHandler}
                min="1"
                max="8"
              />
            </div>

            <div className="col-12 col-sm-6">
              <label className="form-label">Course</label>
              <input
                type="text"
                className="form-control"
                name="course"
                value={input.course}
                onChange={inputHandler}
              />
            </div>

            <div className="col-12 col-sm-6">
              <label className="form-label">System No</label>
              <input
                type="number"
                className="form-control"
                name="sysno"
                value={input.sysno}
                onChange={inputHandler}
              />
            </div>

            <div className="col-12 col-sm-6">
              <label className="form-label">Log In Time</label>
              <input
                type="time"
                className="form-control"
                name="logInTime"
                value={input.logInTime}
                onChange={inputHandler}
              />
            </div>

            <div className="col-12 col-sm-6">
              <label className="form-label">Log Out Time</label>
              <input
                type="time"
                className="form-control"
                name="logOutTime"
                value={input.logOutTime}
                onChange={inputHandler}
              />
            </div>

            <div className="col-12 col-sm-6">
              <label className="form-label">Date</label>
              <input
                type="date"
                className="form-control"
                name="date"
                value={input.date}
                onChange={inputHandler}
              />
            </div>

            <div className="col-12 text-center">
              <button
                className="btn btn-primary px-4"
                onClick={handleSubmit}
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default AddLog;