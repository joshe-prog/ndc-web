
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import "./App.css";
import Homeholder from "./homesection/homeholder";
import CursorSpotlight from "./component/CursorSpotlight";


function App() {
    return (
        <>
         <CursorSpotlight/>

            <Router>
                <Routes>
                    <Route path="/" element={<Homeholder />} />
                </Routes>
            </Router>
        </>
    );
}

export default App;
