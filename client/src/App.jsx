import { Link, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import ManagerDashboard from './pages/ManagerDashboard';
import EmployeeDashboard from './pages/EmployeeDashboard';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from './store/slices/authSlice';

function App() {
  const auth = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  return (
    <div className="min-vh-100 bg-light">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm border-bottom mb-4">
        <div className="container">
          <Link className="navbar-brand" to="/">Home</Link>

          <div className="collapse navbar-collapse">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              {!auth.user && (
                <>
                  <li className="nav-item">
                    <Link className="nav-link" to="/login">Login</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/register">Register</Link>
                  </li>
                </>
              )}
              {auth.user && (
                <>
                  {auth.user.role === 'admin' && (
                    <li className="nav-item">
                      <Link className="nav-link" to="/admin">Admin</Link>
                    </li>
                  )}
                  {auth.user.role === 'manager' && (
                    <li className="nav-item">
                      <Link className="nav-link" to="/manager">Manager</Link>
                    </li>
                  )}
                  {auth.user.role === 'employee' && (
                    <li className="nav-item">
                      <Link className="nav-link" to="/employee">Employee</Link>
                    </li>
                  )}
                </>
              )}
            </ul>

            {auth.user && (
              <button
                className="btn btn-danger"
                onClick={() => dispatch(logout())}
              >
                Logout
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route element={<ProtectedRoute roles={['admin']} />}>
            <Route path="/admin" element={<AdminDashboard />} />
          </Route>
          <Route element={<ProtectedRoute roles={['manager']} />}>
            <Route path="/manager" element={<ManagerDashboard />} />
          </Route>
          <Route element={<ProtectedRoute roles={['employee']} />}>
            <Route path="/employee" element={<EmployeeDashboard />} />
          </Route>

          <Route
            path="/"
            element={
              <div className="text-center mt-5">
                <h2 className="fw-bold">
                  Welcome {auth.user ? auth.user.name : 'Guest'}
                </h2>
                <p className="text-secondary mt-2">
                  Role-Based Project Management Dashboard
                </p>
              </div>
            }
          />
        </Routes>
      </div>
    </div>
  );
}

export default App;
