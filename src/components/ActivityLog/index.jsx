import "./style.css";

export default function ActivityLog({ log }) {

    return (

        <div className="activityLog">

            <h2>Live Activity Log</h2>

            <div className="logContainer">

                {log.length === 0 ? (

                    <p>No activity yet...</p>

                ) : (

                    log.map((item, index) => (

                        <div
                            key={index}
                            className="logItem"
                        >

                            <span className="time">
                                {item.time}
                            </span>

                            <span className={item.type === "HOST" ? "host" : "card"}>
                                {item.type}
                            </span>

                            <span className="message">
                                {item.message}
                            </span>

                        </div>

                    ))

                )}

            </div>

        </div>

    );

}