import React from "react";
import Navbar from "../component/navbar";
import { Row } from "react-bootstrap";
import Homeholder1 from "./homeholder1";
import WelcomeSection from './homeholder2';
import Homeholder3 from "./homeholder3";

function Homeholder() {
    return (
        <div>
            <Navbar />
            <Homeholder1 />         
            <WelcomeSection />
            <Homeholder3/>
        </div>
    );
}

export default Homeholder;
