import { Outlet } from "react-router";
import Header from "../Components/Header";

const Home = () => {
    return(
        <div>
            <Header/>
            <p className="display-7 text-center mt-5 p-5">
            Wikipedia is a free online encyclopedia written and maintained by a community of volunteers, known as Wikipedians, through open collaboration and the wiki software MediaWiki. 
            Founded by Jimmy Wales and Larry Sanger in 2001, Wikipedia has been hosted since 2003 by the Wikimedia Foundation, an American nonprofit organization funded mainly by donations from readers.
            Wikipedia is the largest and most-read reference work in history.
            </p>
            <Outlet />
        </div>
    )
}

export default Home;