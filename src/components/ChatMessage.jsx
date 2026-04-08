import RobotProfileImage from '../assets/robot.png';
import UserProfileImage from '../assets/profile-1.jpg';
//import UserProfileImage from '../assets/user.png';
import dayjs from 'dayjs';
import './ChatMessage.css'

export function ChatMessage({ message, sender }) {
    // console.log(UserProfileImage);
    return (
        <div className={sender === 'user'
            ? 'chat-message-user'
            : 'chat-message-robot'
        }>
            {sender === 'robot' && (
                <img className="chat-message-profile" src={RobotProfileImage} />
            )}
            <div className="chat-message-text">
                {message}
                <div className="time-stamp">
                    {dayjs().format('h:mm A')}
                </div>
            </div>
            {sender === 'user' && (
                <img className="chat-message-profile" src={UserProfileImage} />
            )}

        </div>
    );
}