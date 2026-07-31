import "./style.css";
import { useContext } from "react";
import { ProtocolContext } from "../../context/ProtocolContext";

export default function CardPanel(){
    const { packet } = useContext(ProtocolContext);

return(

<div className="cardPanel">

<h2>SD Card</h2>
{packet && (

<div className="processing">

Processing...

</div>

)}
<p>Status : Ready</p>

<p>Capacity : 128GB</p>

<p>Bus Width : 4-bit</p>

<p>Speed Mode : SDR104</p>

<p>Firmware : 8.20</p>

</div>

);

}