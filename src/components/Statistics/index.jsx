import "./style.css";

export default function Statistics({ log }) {

    const commands = log.filter(x => x.type === "HOST").length;
    const responses = log.filter(x => x.type === "CARD").length;

    return (

        <div className="statistics">

            <div className="statCard">

                <h3>Commands</h3>

                <h1>{commands}</h1>

            </div>

            <div className="statCard">

                <h3>Responses</h3>

                <h1>{responses}</h1>

            </div>

            <div className="statCard">

                <h3>Errors</h3>

                <h1>0</h1>

            </div>

            <div className="statCard">

                <h3>Average Time</h3>

                <h1>1.2 ms</h1>

            </div>

        </div>

    );

}