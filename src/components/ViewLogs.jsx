import React, { useEffect, useState } from "react";
import axios from "axios";
import NavBar from "./NavBar";
import "./Common.css";

const ViewLogs = () => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/view-log")
      .then((response) => {
        setLogs(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <div>
      
      <NavBar/>
      <div className="container mt-4">
        <div className="row">
          <div className="col-12">

            <table className="table table-bordered table-striped table-hover">
              <thead className="table-dark">
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Department</th>
                  <th>Semester</th>
                  <th>Course</th>
                  <th>System No</th>
                  <th>Log In Time</th>
                  <th>Log Out Time</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {logs.map((log, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{log.name}</td>
                    <td>{log.dept}</td>
                    <td>{log.sem}</td>
                    <td>{log.course}</td>
                    <td>{log.sysno}</td>
                    <td>{log.logInTime}</td>
                    <td>{log.logOutTime}</td>
                    <td>{log.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewLogs;