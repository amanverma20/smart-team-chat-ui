import { MessageSquarePlus } from "lucide-react";
import { Link } from "react-router-dom";
import { chats } from "../data/dummyChats";

export default function ChatList() {
  return (
    <div className="container">
      <h2 className="header">
        <MessageSquarePlus size={25} /> Chats
      </h2>
      {chats.map(team => (
        <Link key={team.id} to={`/chat/${team.id}`} className="chat-item">
          <div className="chat-name">{team.name}</div>
          <div className="chat-last">{team.lastMessage}</div>
          <div className="chat-time">{team.time}</div>
        </Link>
      ))}
      <Link to="/new" className="new-chat-btn">+ New Chat</Link>
    </div>
  );
}
