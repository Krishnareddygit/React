import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../Components/Header";
import 'bootstrap/dist/css/bootstrap.min.css';

const Login = () => {
  const username = useRef(null);
  const password = useRef(null);
  const navigate = useNavigate();

  const userLogin = () => {
    const user = username.current.value;
    const pass = password.current.value;

    if (user && pass) {
      navigate("/");  
    } else {
      alert("Please enter username and password");
    }
  };

  return (
    <>
      <Header />

      <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center">
        <div className="border rounded p-4 text-center" style={{ width: "300px" }}>
          <input
            type="text"
            className="form-control mb-3"
            placeholder="Username"
            ref={username}
            required
          />

          <input
            type="password"
            className="form-control mb-3"
            placeholder="Password"
            ref={password}
            required
          />

          <button className="btn btn-primary w-100" onClick={userLogin}>
            Login
          </button>
        </div>
      </div>
    </>
  );
};

export default Login;
