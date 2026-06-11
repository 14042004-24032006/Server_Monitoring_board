import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [metrics, setMetrics] = useState({
    cpu: "",
    ram: "",
    uptime: ""
  });

  const fetchMetrics = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/metrics"
      );
      
      setMetrics(res.data);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchMetrics();

    const interval = setInterval(() => {
      fetchMetrics();
    }, 5000);

    return () => clearInterval(interval);

  }, []);

  return (

    <div className="dashboard">

      <h1 className="dashboard-title">
        Server Monitoring Dashboard
      </h1>

      <div className="card-container">

        <div className="card cpu-card">
          <h2>CPU Usage</h2>

          <div className="circle-chart">
            <div className="circle-inner">
              {metrics.cpu}
            </div>
          </div>

        </div>

        <div className="card ram-card">
          <h2>RAM Usage</h2>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: metrics.ram }}
            ></div>
          </div>

          <p className="metric-text">{metrics.ram}</p>

        </div>

        <div className="card uptime-card">
          <h2>Server Uptime</h2>

          <div className="uptime-box">
            <p>{metrics.uptime}</p>
          </div>

        </div>

      </div>

    </div>

  );

}

export default App;