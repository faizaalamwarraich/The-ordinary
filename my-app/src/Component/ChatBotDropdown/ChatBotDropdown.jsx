import React, { useState, useEffect, useRef } from "react";
import { ImageIcon, SendHorizonal } from "lucide-react";
import "./ChatBotDropdown.css";

const ChatBotDropdown = () => {
    const [messages, setMessages] = useState([
        { id: 1, text: "Hi! I’m Skinthia. How can I help you today?", sender: "chatbot" },
    ]);
    const [input, setInput] = useState("");
    const messagesEndRef = useRef(null);

    const sendMessage = () => {
        if (input.trim() === "") return;

        const userMessage = {
            id: Date.now(),
            text: input,
            sender: "user",
        };

        setMessages((prevMessages) => [...prevMessages, userMessage]);
        setInput("");

        // Simulate chatbot response (replace with backend integration later)
        setTimeout(() => {
            const botMessage = {
                id: Date.now() + 1,
                text: "This is a response from Skinthia.",
                sender: "chatbot",
            };
            setMessages((prevMessages) => [...prevMessages, botMessage]);
        }, 1000);
    };

    const handleKeyPress = (e) => {
        if (e.key === "Enter") sendMessage();
    };

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    return (
        <div className="chatbot-dropdown">
            <div className="chatbot-messages">
                {messages.map((msg) => (
                    <div
                        key={msg.id}
                        className={`chatbot-message ${msg.sender === "user" ? "user" : "bot"}`}
                    >
                        {msg.text}
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            <div className="chatbot-input">
                <button className="icon-btn">
                    <ImageIcon size={20} />
                </button>
                <input
                    type="text"
                    placeholder="Ask Skinthia..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyPress}
                />
                <button className="icon-btn" onClick={sendMessage}>
                    <SendHorizonal size={20} />
                </button>
            </div>
        </div>
    );
};

export default ChatBotDropdown;
