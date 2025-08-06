import React from "react";
import { Link } from "react-router-dom";

function Team() {
  return (
    <div className="container">
      <div className="row p-3 mt-5 border-top">
        <h1 className="text-center ">About Page</h1>
      </div>

      <div
        className="row p-3 text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        <div className="col-6 p-3 text-center">
          <img
            src="media/images/p_photo.jpg"
            style={{ borderRadius: "100%", width: "50%" }}
          />
          <h4 className="mt-5">Parth Parmar</h4>
          <h6>Full Stack Developer </h6>
        </div>
        <div className="col-6 p-3">
          <p>
            Parth Parmar | Full Stack Developer | MERN  Stack | Innovator | Problem Solver
          </p>
          <p>
            I’m Parth Parmar, a passionate Full Stack Developer specializing in building modern, scalable, and impactful web applications using MERN (MongoDB, Express.js, React.js, Node.js) stacks.

            From a curious beginner to a confident creator, my journey has been driven by a deep    love for learning and building.
          </p>
          <p>Projects:<br/>

          MERNMEET – A real-time video conferencing web application featuring screen sharing, chat, and a host-controlled participant approval system for secure and organized meetings.
          <br/>

BULLWAR A Zerodha-inspired stock trading simulation platform, built with a clean, modern UI and a secure, scalable backend, offering real-time trade simulation and portfolio tracking for learning and practice.


          </p>
          <p>
            Connect on <a href="">Linkedin</a> / <a href="">GitHub</a> /{" "}
            <a href="">Mail</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;
