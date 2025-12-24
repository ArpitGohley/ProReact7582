import { useEffect, useState } from "react";

function Trains() {
  const [trains, setTrains] = useState([]);
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  // READ
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("trains")) || [];
    setTrains(saved);
  }, []);

  const saveData = (data) => {
    localStorage.setItem("trains", JSON.stringify(data));
    setTrains(data);
  };

  // CREATE
  const handleSubmit = (e) => {
    e.preventDefault();

    const newTrain = {
      id: Date.now(),
      name,
      from,
      to,
    };

    saveData([...trains, newTrain]);

    setName("");
    setFrom("");
    setTo("");
  };

  // DELETE
  const handleDelete = (id) => {
    const filtered = trains.filter((t) => t.id !== id);
    saveData(filtered);
  };

  return (
    <div className="page">
      {/* FORM */}
      <div className="form">
        <h2>Add Train</h2>

        <form onSubmit={handleSubmit}>
          <input
            placeholder="Train Name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            placeholder="From Station"
            required
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          />
          <input
            placeholder="To Station"
            required
            value={to}
            onChange={(e) => setTo(e.target.value)}
          />
          <button>Add Train</button>
        </form>
      </div>

      {/* TABLE */}
      <div className="table-container">
        <h2>Train List</h2>

        <table>
          <thead>
            <tr>
              <th>Train</th>
              <th>From</th>
              <th>To</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {trains.map((t) => (
              <tr key={t.id}>
                <td>{t.name}</td>
                <td>{t.from}</td>
                <td>{t.to}</td>
                <td>
                  <button
                    onClick={() => handleDelete(t.id)}
                    style={{ background: "red" }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {trains.length === 0 && (
              <tr>
                <td colSpan="4" style={{ textAlign: "center" }}>
                  No trains added
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Trains;
