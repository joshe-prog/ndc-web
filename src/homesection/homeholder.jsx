import React from "react";
import Navbar from "../component/navbar";
import { Row } from "react-bootstrap";
import Homeholder1 from "./homeholder1";
import OurBelief from "./homeholder2";
import WelcomeSection from "./homeholder2";

function Homeholder() {
    return (
        <div>
            <Navbar />
            <Homeholder1 />
            <WelcomeSection/>
        </div>
    );
}

export default Homeholder;
