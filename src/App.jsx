
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import "./App.css";
import Homeholder from "./homesection/homeholder";
import CursorSpotlight from "./component/CursorSpotlight";
import AboutHolder from "./aboutsection/aboutholder";


function App() {
    return (
        <>
       

            <Router>
                <Routes>
                    <Route path="/" element={<Homeholder />} />
                    <Route path="/about"  element={ <AboutHolder/> } />
                </Routes>
            </Router>
        </>
    );
}

export default App;
