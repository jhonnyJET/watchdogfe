import React, { use, useEffect, useState } from "react";
import Grid from "./Grid";
import "./Grid.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import { base } from "framer-motion/client";
import baseApi from "./api/baseApi";
import Nav from 'react-bootstrap/Nav';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import Button from 'react-bootstrap/Button';
import Table from 'react-bootstrap/Table';

// Timeline e sistemas
const timeline = [
  "2025-07-26 05:12:35.708", "2025-07-26 05:25:12.123", "2025-07-26 05:40:48.567",
  "2025-07-26 06:05:10.234", "2025-07-26 06:20:30.001", "2025-07-26 06:35:50.456",
  "2025-07-26 06:50:15.789", "2025-07-26 07:05:05.321", "2025-07-26 07:20:45.654",
  "2025-07-26 07:35:30.987", "2025-07-26 07:50:10.111", "2025-07-26 08:05:55.222",
  "2025-07-26 08:20:40.333", "2025-07-26 08:35:25.444", "2025-07-26 08:50:10.555",
  "2025-07-26 09:05:05.666", "2025-07-26 09:20:50.777", "2025-07-26 09:35:35.888",
  "2025-07-26 09:50:20.999", "2025-07-26 10:05:10.111", "2025-07-26 10:20:55.222",
  "2025-07-26 10:35:40.333", "2025-07-26 10:50:25.444", "2025-07-26 11:05:10.555",
  "2025-07-26 11:20:05.666", "2025-07-26 11:35:50.777", "2025-07-26 11:50:35.888",
  "2025-07-26 12:05:20.999", "2025-07-26 12:20:05.111", "2025-07-26 12:35:50.222"
];

const systems = ["change_log", "job_summary","cos", "cmas"];
  
const generateJobs = (count, startOrder = 637812100) => {
  const jobs = [];
  for (let i = 0; i < count; i++) {
    const type = i % 2 === 0 ? "COLLECT" : "DELIVER";
    jobs.push({ orderNumber: startOrder + i, jobType: type, status: "ASSIGNED" });
  }
  return jobs;
};

// Eventos por sistema/timestamp
const eventsData = {};
systems.forEach(system => {
  eventsData[system] = {};
  timeline.forEach((time, index) => {
    const numEvents = Math.floor(Math.random() * 3);
    const cellEvents = [];
    for (let i = 0; i < numEvents; i++) {
      cellEvents.push({
        ongoingJob: [],
        jobOffers: generateJobs(Math.floor(Math.random() * 4) + 1, 637812100 + index*10 + i*4),
        queuedJob: []
      });
    }
    eventsData[system][time] = cellEvents;
  });
});

// localStorage.setItem('cred', JSON.stringify({ api_token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmcmVzaCI6MTc1ODI3NTQxMy4wOTcwNTYsImlhdCI6MTc1ODI1MzgxMywianRpIjoiMjU3YzA4NTgtMzY2Mi00N2I0LTk5OTUtOTdjMDAwNTMxYjM0IiwidHlwZSI6ImFjY2VzcyIsInN1YiI6ImpvbmF0aGFzLnNhbnRvc0BqdXN0ZWF0dGFrZWF3YXkuY29tIiwibmJmIjoxNzU4MjUzODEzLCJleHAiOjE3NTgzNDAyMTN9.0pkPAc-jdK8MB0H00XCp1jJh5V9vaJQnuwJiSNgEiOw' }));

// const data = await baseApi.get('disparity-report/delivery/ce6b7a7d-2974-48b2-8250-309a2a5b1025')
// const events = data.data.report || { change_log: {}, cmas: {}, cos: {}, job_summary: {} };
// console.log("fetched data", data)

export default function App() {
  const PAGE_SIZE = 100;
  const [loggedIn, setLoggedIn] = useState(false);
  const [page, setPage] = useState(0);
  const [tab, setTab] = useState(0);
  const [events, setEvents] = useState([]);
  const [anomalies, setAnomalies] = useState([]);
  const [isFetching, setIsFetching] = useState(false);
  const [dataTimeline, setDataTimeline] = useState([]);
  const totalPages = Math.ceil(dataTimeline.length / PAGE_SIZE);
  const pageTimeline = dataTimeline;

  const fetchAnomalies = async () => {
    console.log("Fetching anomalies");
    try {
      const response = await baseApi.get(`job-flow-anomaly-report`);
      console.log("fetched anomalies", response);
      setAnomalies(response.data || []);
    } catch (error) {
      console.error("Error fetching anomalies:", error);
    }
  };

  useEffect(() => {
    fetchAnomalies();
    validateIfLoggedIn();
    window.addEventListener('storage', storageEventHandler, false);
  }, []);

  const validateIfLoggedIn = async () => {
    const cred = localStorage.getItem('cred');
    if(cred) {
      const result = await baseApi.get('protected', { headers: { Authorization: `Bearer ${cred.api_token}` } })
      console.log("result", result)
      if(result.status === 200 && result.data.logged_in_as ) {
        setLoggedIn(true);
      } else {
        setLoggedIn(false);
      }
    }
  }

  const getDisparityReportTab = () => (
      <div className="app-container" >
        <div style={{ marginBottom: "20px", marginTop:"20px", width:"600px" }}>
          <InputGroup className="mb-3">
              <Form.Control
                placeholder="Enter Delivery ID"
                aria-label="Delivery ID"
                aria-describedby="basic-addon2"
                id="deliveryIdInput"
              />
              <Button onClick={() => fetchDisparityReport()} variant="outline-secondary" id="button-addon2">
                Fetch Report
              </Button>
            </InputGroup> 
        </div>
        {isFetching ? <div className="loading-overlay">Loading...</div> : 
          events && events.length === 0 ? null : (<div>                 
          <h2 style={{ color: "#fff", textAlign: "center" }}>Disparity Report Summary</h2>
          <Grid timeline={pageTimeline} systems={systems} eventsData={events} />
        </div> )
        } 

      
      </div>
  )

  const getAnomaliesTab = () => (
    <div className="app-container" >
      <Table striped bordered hover size="sm">
      <thead>
        <tr>          
          <th>Mode</th>
          <th>type</th>
          <th>time</th>
          <th>error_msg</th>
          <th>payload</th>
        </tr>
      </thead>
      <tbody>
        {anomalies.map((anomaly, index) => (
          <tr key={index} >
            <td>{anomaly.mode}</td>
            <td>{anomaly.type}</td>
            <td>{anomaly.time}</td>
            <td>{anomaly.error_msg}</td>
            <td ><div style={{ overflow: "hidden", maxHeight: "100px" }}>{JSON.stringify(anomaly.payload)}</div></td>
          </tr>))}
      </tbody>
    </Table>
    </div>            
  )

  const getLoginPrompt = () => (
    <div className="app-wrapper">      
      <div className="app-container" style={{textAlign:"center", marginTop:"50px", maxWidth:"400px"}}>      
        <h2 style={{color:"#fff", textAlign:"center", margin:"40px 20px"}}>Please Log In</h2>
        <InputGroup className="mb-3">
          <InputGroup.Text id="basic-addon1">@</InputGroup.Text>
          <Form.Control
            placeholder="Username"
            aria-label="Username"
            aria-describedby="basic-addon1"
            id="username"
          />
        </InputGroup>
        <InputGroup className="mb-3">
          <InputGroup.Text id="basic-addon1">#</InputGroup.Text>
          <Form.Control
            placeholder="Password"
            aria-label="password"
            aria-describedby="basic-addon1"
            type="password"
            id="password"
          />
        </InputGroup>
        <div className="d-grid gap-2">
          <Button onClick={handleLogin} variant="outline-light" size="lg">
            Login
          </Button>
        </div>
      </div>
    </div>
  );

  const fetchDisparityReport = async () => {
    const deliveryId = document.getElementById('deliveryIdInput').value;
    console.log("Fetching disparity report for delivery ID:", deliveryId);
    try {
      setIsFetching(true);
      setEvents([]);
      const response = await baseApi.get(`disparity-report/delivery/${deliveryId}`);
      setEvents(response.data.report || []);
      setDataTimeline(response.data.timeline || []);
    } catch (error) {
      console.error("Error fetching disparity report:", error);
    } finally {
      setIsFetching(false);
      setPage(1);
    }
  }


  const handleLogin = async () => {
    const user = document.getElementById("username")
    const password = document.getElementById("password")
    try {
      const result = await baseApi.post("login", {email: user.value, password: password.value})
      if(result.status == 200 && result.data.api_token) {
        console.log("login success", result.data)
        localStorage.setItem("cred", JSON.stringify(result.data));
        setLoggedIn(true);
      }
    } catch (error){
      window.alert("Error logging in")
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('cred');
    setLoggedIn(false)
  }

  const storageEventHandler = (event) => {
    console.log('Storage event detected:', event);
    if (event.key === 'cred') {
      console.log('Storage event detected:', event);
      validateIfLoggedIn();
    }
  }

  return (
    
    <div>
      {!loggedIn ? getLoginPrompt() :     
        (
          <>
          <div  style={{float:"right", display:"flex", justifyContent:"flex-end", marginRight: "20px"}}>
            <Button onClick={handleLogout} variant="dark">Logout</Button>
          </div>
          <Tabs
            defaultActiveKey="anomalies"
            id="justify-tab-example"
            className="mb-3"
            justify
          >
            <Tab eventKey="anomalies" title="Anomalies">
              <div className="app-wrapper">
                {getAnomaliesTab()}
              </div>            
            </Tab>
            <Tab eventKey="disparity" title="Disparity Report">
              <div className="app-wrapper">
                {getDisparityReportTab()}
              </div>            
            </Tab>
            <Tab eventKey="settings" title="Settings">
              <div className="app-wrapper">
                <div style={{color:"#fff", textAlign:"center", marginTop:"20px"}}>Settings Tab Content</div>
              </div>            
            </Tab>
          </Tabs>          
          </>
)}  
    </div>
      
  );
}
