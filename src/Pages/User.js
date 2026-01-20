import { useParams } from "react-router-dom";
import Header from "../Components/Header";

function User() {
  const { id } = useParams();
  return(
    <div>
    <Header />
    <div className="prod">
    <h2>User ID: {id}</h2>
    </div>
    </div>
  );
}

export default User;