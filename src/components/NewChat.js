import { ArrowLeft, Smile } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function NewChat() {
  const [name, setName] = useState("");
  const [icebreaker, setIcebreaker] = useState("");

  return (
    <div className="container">
      <Link to="/" className="back"><ArrowLeft size={18}/> Back</Link>
      <h2 className="header">Start a New Chat</h2>

      <input
        className="input"
        value={name}
        placeholder="enter participant name"
        onChange={e => setName(e.target.value)}
      />

      <button
        onClick={() =>
          setIcebreaker(`Hi ${name || "there"}! Hope you are doing great.`)
        }
      >
        <Smile size={16}/> Generate Icebreaker
      </button>

      {icebreaker && <div className="note">🎉 {icebreaker}</div>}
    </div>
  );
}
