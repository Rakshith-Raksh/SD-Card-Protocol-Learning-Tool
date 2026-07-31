import "./style.css";

import { motion } from "framer-motion";

import { useContext } from "react";

import { ProtocolContext } from "../../context/ProtocolContext";

export default function LaneBus(){

const {packet,responsePacket}=useContext(ProtocolContext);

return(

<div className="laneContainer">

{[1,2,3,4,5].map((lane)=>(

<div
key={lane}
className="lane"
>

{/* Host → Card */}

{packet && packet.lane===lane &&(

<motion.div

className="packet"

initial={{x:-350}}

animate={{x:350}}

transition={{duration:1}}

>

{packet.command}

</motion.div>

)}

{/* Card → Host */}

{responsePacket && responsePacket.lane===lane &&(

<motion.div

className="responsePacket"

initial={{x:350}}

animate={{x:-350}}

transition={{duration:1}}

>

{responsePacket.response}

</motion.div>

)}

</div>

))}

</div>

);

}