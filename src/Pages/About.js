import Header from "../Components/Header";
import "./Combined.css"

const About = () => {
    return(
        <div>
            <Header />
            <p className="display-7 justify-content-center align-items-center mt-5 p-5">
            Wikipedia is a free online encyclopedia written and maintained by a community of volunteers, known as Wikipedians, through open collaboration and the wiki software MediaWiki. 
            Founded by Jimmy Wales and Larry Sanger in 2001, Wikipedia has been hosted since 2003 by the Wikimedia Foundation, an American nonprofit organization funded mainly by donations from readers.
            Wikipedia is the largest and most-read reference work in history.
            </p>
        </div>
    )
}

export default About;