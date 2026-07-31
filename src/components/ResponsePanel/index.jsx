import "./style.css";

export default function ResponsePanel({response}) {

    return (

        <div className="responsePanel">

            <h2>Card Response Interface</h2>

            <div className="responseField">

                <label>Parsed Response</label>

                <input
  value={response.response}
  readOnly
/>

            </div>

            <div className="responseField">

                <label>Raw Response</label>

                <input
                    value={response.raw}
                    readOnly
                />

            </div>

            <div className="responseField">

                <label>Response Time</label>

                <input
                    value={response.time}
                    readOnly
                />

            </div>

            <div className="responseField">

                <label>Card State</label>

                <input
                    value={response.state}
                    readOnly
                />

            </div>

            <div className="responseField">

                <label>CRC Status</label>

                <input
                    value={response.crc}
                    readOnly
                />

            </div>

            <div className="responseField">

                <label>Error</label>

                <input
                    value="NONE"
                    readOnly
                />

            </div>

        </div>

    );

}