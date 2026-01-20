import { NavLink, Outlet } from "react-router-dom";
import Header from "../Components/Header";

const Dashboard = () => {
  return (
    <>
    <Outlet />
      <Header />

      <nav>
        <NavLink to="settings">Click here for more Settings</NavLink>
      </nav>

<h1>This is Dashboard</h1>

<Outlet />
    </>
);
};

export default Dashboard;
