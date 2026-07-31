import "./styles/global.css";
import { useState, useContext } from "react";

import { simulateSDResponse } from "./services/sdProtocolSimulator";
import { ProtocolContext } from "./context/ProtocolContext";

import Header from "./components/Header";
import HostPanel from "./components/HostPanel";
import LaneBus from "./components/LaneBus";
import CardPanel from "./components/CardPanel";
import CommandPanel from "./components/CommandPanel";
import ResponsePanel from "./components/ResponsePanel";
import ActivityLog from "./components/ActivityLog";
import Statistics from "./components/Statistics";

function App() {

    const {
        setPacket,
        setResponsePacket
    } = useContext(ProtocolContext);

    // Selected command
    const [command, setCommand] = useState("CMD0");

    const [cardResponse, setCardResponse] = useState({

        response: "R1",
        raw: "0x00000000",
        state: "READY",
        crc: "PASS",
        error: "NONE",
        time: "0 ms"

    });

    const [activityLog, setActivityLog] = useState([]);

    function sendCommand() {

        const result = simulateSDResponse(command);

        const lane = Math.floor(Math.random() * 5) + 1;

        setPacket({

            command,

            lane

        });

        setTimeout(() => {

            setPacket(null);

            setResponsePacket({

                response: result.response,

                lane

            });

            setCardResponse(result);

            setActivityLog(prev => [

                ...prev,

                {

                    time: new Date().toLocaleTimeString(),

                    type: "HOST",

                    message: command

                },

                {

                    time: new Date().toLocaleTimeString(),

                    type: "CARD",

                    message: result.response

                }

            ]);

        },1000);

        setTimeout(()=>{

            setResponsePacket(null);

        },2000);

    }

    return (

<div className="app">

<Header/>

<div className="topSection">

<HostPanel/>

<LaneBus/>

<CardPanel/>

</div>

<div className="sendSection">

<button

className="sendButtonLarge"

onClick={sendCommand}

>

SEND COMMAND

</button>

</div>

<div className="middleSection">

<CommandPanel

command={command}

setCommand={setCommand}

/>

<ResponsePanel

response={cardResponse}

/>

</div>

<ActivityLog log={activityLog}/>

<Statistics log={activityLog}/>

</div>

    );

}

export default App;