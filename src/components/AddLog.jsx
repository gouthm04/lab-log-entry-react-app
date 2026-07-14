return (
  <>
    <NavBar />

    <div className="container mt-4">
      <h2 className="page-title">Add Lab Log</h2>

      <div className="content-card">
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
            <select
              className="form-select"
              name="dept"
              value={input.dept}
              onChange={inputHandler}
            >
              <option value="">Select Department</option>
              <option value="MCA">MCA</option>
              <option value="BCA">BCA</option>
              <option value="MSc CS">MSc CS</option>
              <option value="BSc CS">BSc CS</option>
              <option value="BTech">BTech</option>
            </select>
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
            <select
              className="form-select"
              name="course"
              value={input.course}
              onChange={inputHandler}
            >
              <option value="">Select Course</option>
              <option value="Python">Python</option>
              <option value="Java">Java</option>
              <option value="C Programming">C Programming</option>
              <option value="C++">C++</option>
              <option value="Data Structures">Data Structures</option>
              <option value="DBMS">DBMS</option>
              <option value="Operating Systems">Operating Systems</option>
              <option value="Computer Networks">Computer Networks</option>
              <option value="Web Programming">Web Programming</option>
              <option value="React">React</option>
            </select>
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

          <div className="col-12 text-center mt-3">
            <button
              className="btn btn-primary btn-submit"
              onClick={handleSubmit}
            >
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  </>
);