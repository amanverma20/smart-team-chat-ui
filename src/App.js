import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import "./App.css";
import ChatList from "./components/ChatList";
import ChatWindow from "./components/ChatWindow";
import NewChat from "./components/NewChat";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ChatList />} />
        <Route path="/chat/:id" element={<ChatWindow />} />
        <Route path="/new" element={<NewChat />} />
      </Routes>
    </Router>
  );
}
