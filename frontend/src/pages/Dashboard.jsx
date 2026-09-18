import { useEffect, useState } from "react";
import API from "../api";

function Dashboard() {
  const [sensor, setSensor] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [disasters, setDisasters] = useState([]);

  const loadDashboard = async () => {
    try {
      const sensorResponse = await API.get("/api/sensors/latest");
      const alertResponse = await API.get("/api/alerts/active");
      const disasterResponse = await API.get("/api/disasters/active");

      setSensor(sensorResponse.data);
      setAlerts(alertResponse.data);
      setDisasters(disasterResponse.data);
    } catch (error) {
      console.error("Dashboard error:", error);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="mb-2 text-3xl font-bold text-gray-800">
        Smart Disaster Alert Dashboard
      </h1>

      <p className="mb-6 text-gray-600">
        Real-time disaster monitoring and rescue management
      </p>

      {/* Sensor Status */}
      <div className="mb-6 rounded-xl bg-white p-5 shadow">
        <h2 className="mb-4 text-xl font-bold">
          Latest Sensor Data
        </h2>

        {sensor ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">

            <div className="rounded-lg bg-blue-50 p-4">
              <p className="text-gray-500">Water Level</p>
              <p className="text-2xl font-bold">
                {sensor.water_level}
              </p>
            </div>

            <div className="rounded-lg bg-orange-50 p-4">
              <p className="text-gray-500">Temperature</p>
              <p className="text-2xl font-bold">
                {sensor.temperature}°C
              </p>
            </div>

            <div className="rounded-lg bg-red-50 p-4">
              <p className="text-gray-500">Gas Level</p>
              <p className="text-2xl font-bold">
                {sensor.gas_level}
              </p>
            </div>

            <div className="rounded-lg bg-purple-50 p-4">
              <p className="text-gray-500">Vibration</p>
              <p className="text-2xl font-bold">
                {sensor.vibration}
              </p>
            </div>

          </div>
        ) : (
          <p>No sensor data available.</p>
        )}
      </div>

      {/* Risk Status */}
      {sensor && (
        <div className="mb-6 rounded-xl bg-white p-5 shadow">

          <h2 className="mb-4 text-xl font-bold">
            Current Risk Status
          </h2>

          <div className="flex flex-wrap gap-6">

            <div>
              <p className="text-gray-500">Risk Score</p>
              <p className="text-3xl font-bold">
                {sensor.risk_score}
              </p>
            </div>

            <div>
              <p className="text-gray-500">Risk Level</p>
              <p className="text-3xl font-bold">
                {sensor.risk_level}
              </p>
            </div>

            <div>
              <p className="text-gray-500">Disaster Type</p>
              <p className="text-3xl font-bold">
                {sensor.disaster_type}
              </p>
            </div>

          </div>
        </div>
      )}

      {/* Active Alerts */}
      <div className="mb-6 rounded-xl bg-white p-5 shadow">

        <h2 className="mb-4 text-xl font-bold">
          Active Emergency Alerts
        </h2>

        {alerts.length === 0 ? (
          <p className="text-green-600">
            No active alerts.
          </p>
        ) : (
          <div className="space-y-3">

            {alerts.map((alert) => (
              <div
                key={alert.id}
                className="rounded-lg border border-red-200 bg-red-50 p-4"
              >
                <p className="font-bold text-red-700">
                  {alert.disaster_type}
                </p>

                <p>
                  Risk: {alert.risk_score}%
                </p>

                <p>
                  Level: {alert.risk_level}
                </p>

                <p className="mt-2">
                  {alert.message}
                </p>
              </div>
            ))}

          </div>
        )}
      </div>

      {/* Active Disasters */}
      <div className="rounded-xl bg-white p-5 shadow">

        <h2 className="mb-4 text-xl font-bold">
          Active Disasters
        </h2>

        {disasters.length === 0 ? (
          <p className="text-green-600">
            No active disasters.
          </p>
        ) : (
          <div className="space-y-3">

            {disasters.map((disaster) => (
              <div
                key={disaster.id}
                className="rounded-lg border p-4"
              >
                <p className="font-bold">
                  {disaster.disaster_type}
                </p>

                <p>
                  Risk Score: {disaster.risk_score}
                </p>

                <p>
                  Risk Level: {disaster.risk_level}
                </p>

                <p>
                  Status: {disaster.status}
                </p>
              </div>
            ))}

          </div>
        )}

      </div>

    </div>
  );
}

export default Dashboard;