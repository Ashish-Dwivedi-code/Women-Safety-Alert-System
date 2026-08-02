import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login/Login.jsx";
import Register from "./pages/Register/Register.jsx";
import UserDashboard from "./pages/UserDashboard/UserDashboard.jsx";
import AdminDashboard from "./pages/AdminDashboard/AdminDashboard.jsx";

import ProtectedRoute from "./components/ProtectedRoute";
import JourneyTracking from "./pages/JourneyTracking/JourneyTracking.jsx";
import NearbyPlaces from "./pages/NearbyPlaces/NearbyPlaces.jsx";
import TrackJourney from "./pages/TrackJourney/TrackJourney.jsx";
import Heatmap from "./pages/Heatmap/HeatMap.jsx";
import IncidentReport from "./pages/IncidentReport/IncidentReport.jsx";
import AdminIncidents from "./pages/AdminIncident/AdminIncidents.jsx";
import AdminSOS from "./pages/AdminSOS/AdminSOS.jsx";
import Profile from "./pages/Profile/Profile.jsx";
import ChangePassword from "./pages/ChangePassword/ChangePassword.jsx";
import EditProfile from "./pages/EditProfile/EditProfile.jsx";
import AdminUsers from "./pages/AdminUsers/AdminUsers.jsx";
import ManageContacts from "./pages/ManageContacts/ManageContacts.jsx";

function App() {

  return (
    <Routes>

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <UserDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/journey"
        element={
          <ProtectedRoute>
            <JourneyTracking />
          </ProtectedRoute>
        }
      />

      <Route
        path="/nearby"
        element={
          <ProtectedRoute>
            <NearbyPlaces />
          </ProtectedRoute>
        }
      />

      <Route
        path="/track/:trackingId"
        element={
          <ProtectedRoute>
            <TrackJourney />
          </ProtectedRoute>
        }
      />

      <Route
        path="/heatmap"
        element={
            <ProtectedRoute>
                <Heatmap />
            </ProtectedRoute>
      }
      />

      <Route
          path="/report-incident"
          element={
              <ProtectedRoute>
                  <IncidentReport />
              </ProtectedRoute>
          }
      />

      <Route

          path="/admin/incidents"

          element={

          <ProtectedRoute>

          <AdminIncidents/>

          </ProtectedRoute>

          }

      />

      <Route

          path="/admin/sos"

          element={

          <ProtectedRoute>

          <AdminSOS/>

          </ProtectedRoute>

          }

      />

      <Route
          path="/profile"
          element={
              <ProtectedRoute>
                  <Profile />
              </ProtectedRoute>
          }
      />

      <Route
          path="/change-password"
          element={
              <ProtectedRoute>
                  <ChangePassword/>
              </ProtectedRoute>
          }
      />

      <Route
          path="/edit-profile"
          element={
              <ProtectedRoute>
                  <EditProfile/>
              </ProtectedRoute>
          }
      />

      <Route
          path="/admin/users"
          element={
              <ProtectedRoute>
                  <AdminUsers />
              </ProtectedRoute>
          }
      />

      <Route
          path="/manage-contacts"
          element={
              <ProtectedRoute>
                  <ManageContacts />
              </ProtectedRoute>
          }
      />

    </Routes>

    
    
  );
}

export default App;