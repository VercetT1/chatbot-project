import { useState } from 'react'
import { Chatbot } from 'supersimpledev';
import LoadingSpinnerGif from '../assets/loading-spinner.gif';
import './ChatInput.css';


export function ChatInput({ chatMessages, setChatMessages }) {
    const [inputText, setInputText] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    function saveInputText(event) {
        setInputText(event.target.value);
    }

    async function sendMessage() {
        if (inputText.trim() === '' || isLoading) return;
        setIsLoading(true);
        const newChatMessages = [
            ...chatMessages,
            {
                message: inputText,
                sender: 'user',
                id: crypto.randomUUID()
            }
        ]
        setInputText('');
        setChatMessages(newChatMessages);

        setChatMessages([
            ...newChatMessages,
            {
                message: <img
                    className="spinner-image"
                    src={LoadingSpinnerGif}
                />
                ,
                sender: 'robot',
                id: crypto.randomUUID()
            }
        ]);

        const response = await Chatbot.getResponseAsync(inputText);
        setChatMessages([
            ...newChatMessages,
            {
                message: response,
                sender: 'robot',
                id: crypto.randomUUID()
            }
        ]);

        setIsLoading(false);
    }

    function sendUsingKey(event) {
        if (event.key === 'Enter') {
            if (inputText.trim() !== '') {
                sendMessage();
            }
        } else if (event.key === 'Escape') {
            setInputText('');
        }
    }

    function clearMessages() {
        localStorage.removeItem('messages');
        setChatMessages([]);
    }

    return (
        <div className="chat-input-container">
            <input
                placeholder="Send a message to the chatbot"
                size="30"
                onChange={saveInputText}
                value={inputText}
                onKeyDown={sendUsingKey}
                className="chat-input"
            />
            <button
                onClick={sendMessage}
                className="send-button"
            >
                Send
            </button>

            <button
                onClick={clearMessages}
                className="clear-button"
            >
                Clear
            </button>
        </div>
    );
}