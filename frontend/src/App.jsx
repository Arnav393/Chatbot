import { useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async (event) => {
    event.preventDefault();

    if (!message.trim() || loading) {
      return;
    }

    const userMessage = message.trim();

    setMessages((previousMessages) => [
      ...previousMessages,
      {
        role: "user",
        text: userMessage,
      },
    ]);

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5001/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setMessages((previousMessages) => [
        ...previousMessages,
        {
          role: "assistant",
          text: data.reply,
        },
      ]);
    } catch (error) {
      console.error(error);

      setMessages((previousMessages) => [
        ...previousMessages,
        {
          role: "assistant",
          text: "Sorry, something went wrong. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="chat-container">

        <header className="chat-header">
          <h1>Gemini Chatbot</h1>
          <p>Ask me anything</p>
        </header>

        <main className="chat-messages">

          {messages.length === 0 && (
            <div className="welcome-message">
              <h2>Hello! 👋</h2>
              <p>How can I help you today?</p>
            </div>
          )}

          {messages.map((msg, index) => (
            <div
              key={index}
              className={`message-wrapper ${msg.role}`}
            >
              <div className="message">
                {msg.text}
              </div>
            </div>
          ))}

          {loading && (
            <div className="message-wrapper assistant">
              <div className="message loading">
                Gemini is typing...
              </div>
            </div>
          )}

        </main>

        <form className="chat-input" onSubmit={sendMessage}>

          <input
            type="text"
            placeholder="Type your message..."
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            disabled={loading}
          />

          <button
            type="submit"
            disabled={!message.trim() || loading}
          >
            Send
          </button>

        </form>

      </div>
    </div>
  );
}

export default App;