import { ArrowLeft, Lightbulb, Sparkles } from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { chats } from "../data/dummyChats";

export default function ChatWindow() {
  const { id } = useParams();
  const chat = chats.find(team => team.id === Number(id));
  const [summary, setSummary] = useState("");
  const [smartReply, setSmartReply] = useState("");

  if (!chat) return <div className="container">Chat not found</div>;

  return (
    <div className="container">
      <Link to="/" className="back"><ArrowLeft size={18}/> Back</Link>
      <h2 className="header">{chat.name}</h2>

      <div className="messages">
        {chat.messages.map((m, i) => (
          <div key={i} className="message">
            <strong>{m.sender}: </strong>{m.text}
          </div>
        ))}
      </div>

      <div className="btn-group">
        <button
          onClick={() => setSummary("This is a dummy summary of the thread.")}
        >
          <Sparkles size={15}/> Summarize Thread
        </button>
        <button
          onClick={() => setSmartReply("let's do it tomorrow!")}
        >
          <Lightbulb size={15}/> Smart Reply Suggestion
        </button>
      </div>

      {summary && <div className="note">📝 {summary}</div>}
      {smartReply && <div className="note">💡 {smartReply}</div>}
    </div>
  );
}
