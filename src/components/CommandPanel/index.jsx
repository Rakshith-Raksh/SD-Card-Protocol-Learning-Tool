import "./style.css";


export default function CommandPanel({ command, setCommand }) {

  return (
    <div className="commandPanel">

      <h2>Host Command Interface</h2>

      <div className="field">

        <label>Command Number</label>
       <select
    value={command}
    onChange={(e) => setCommand(e.target.value)}
>
    {Array.from({ length: 64 }, (_, i) => (
        <option key={i} value={`CMD${i}`}>
            CMD{i}
        </option>
    ))}
</select>   

      </div>

      <div className="field">

        <label>Application Command</label>

        <div className="radioGroup">

          <label>
            <input type="radio" name="appcmd" />
            Yes
          </label>

          <label>
            <input
              type="radio"
              name="appcmd"
              defaultChecked
            />
            No
          </label>

        </div>

      </div>

      <div className="field">

        <label>Command Argument (32-bit)</label>

        <input
          type="text"
          defaultValue="0x00000000"
        />

      </div>

      <div className="field">

        <label>Command Loop</label>

        <input
          type="number"
          defaultValue="0"
        />

      </div>

      <div className="field">

        <label>Loop Delay</label>

        <div className="delay">

          <input
            type="number"
            defaultValue="100"
          />

          <select>

            <option>ms</option>

            <option>us</option>

          </select>

        </div>

      </div>

      <div className="field">

        <label>Data Buffer Pattern</label>

        <input
          type="text"
          defaultValue="0xAB"
        />

      </div>

      <div className="field">

        <label>Exit Condition</label>

        <select>

          <option>Success</option>

          <option>Error</option>

          <option>Timeout</option>

          <option>Loop Count</option>

        </select>

      </div>

    </div>
  );
}