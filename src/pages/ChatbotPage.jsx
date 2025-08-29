import React, { useState, useRef, useEffect } from 'react';
import { Box, TextField, Paper, Typography, Avatar, IconButton } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { GoogleGenerativeAI } from '@google/generative-ai';

function ChatbotPage() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);
  const messagesEndRef = useRef(null);
  const apiKey = "AIzaSyDUvh-jm3I7Vlbp1ziaNlOXgAFYp1eWmJk";

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages]);

  const handleSend = async () => {
    if (input.trim() && apiKey) {
      const userInput = input;
      const newMessages = [...messages, { text: userInput, sender: 'user' }];
      setMessages(newMessages);
      setInput('');

      try {
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash"});
        const result = await model.generateContent(userInput);
        const response = await result.response;
        const text = response.text();

        setMessages([...newMessages, { text: text, sender: 'ai' }]);
      } catch (error) {
        console.error(error);
        setMessages([...newMessages, { text: 'Error: Unable to get a response from Gemini.', sender: 'ai' }]);
      }
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        maxWidth: '800px',
        margin: 'auto',
        backgroundColor: '#F0F4F7',
        boxShadow: '0 0 10px rgba(0,0,0,0.1)'
      }}
    >
      <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#7AB4D5', color: 'white' }}>
        <Typography variant="h5" sx={{ fontFamily: 'Space Grotesk'}}>Chatbot</Typography>
      </Box>

      <Box sx={{ flexGrow: 1, overflowY: 'auto', p: 2 }}>
        {messages.map((message, index) => {
          const isUser = message.sender === 'user';
          return (
            <Box key={index} sx={{ display: 'flex', justifyContent: isUser ? 'flex-end' : 'flex-start', mb: 2 }}>
              {!isUser && <Avatar sx={{ bgcolor: '#A394BF', mr: 1 }}>AI</Avatar>}
              <Paper
                sx={{
                  p: 1.5,
                  backgroundColor: isUser ? '#7AB4D5' : 'white',
                  color: isUser ? 'white' : 'black',
                  borderRadius: isUser ? '20px 20px 5px 20px' : '20px 20px 20px 5px',
                  maxWidth: '70%',
                  boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
                }}
              >
                <Typography variant="body1">{message.text}</Typography>
              </Paper>
              {isUser && <Avatar sx={{ bgcolor: '#7AB4D5', ml: 1 }}>U</Avatar>}
            </Box>
          )
        })}
        <div ref={messagesEndRef} />
      </Box>

      <Box sx={{ p: 2, backgroundColor: 'white', display: 'flex', alignItems: 'center' }}>
        <TextField
          fullWidth
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          sx={{ 
            '& .MuiOutlinedInput-root': {
              borderRadius: '20px',
              '&.Mui-focused fieldset': {
                borderColor: '#A394BF'
              },
            },
            '& label.Mui-focused': {
              color: '#A394BF'
            }
          }}
        />
        <IconButton onClick={handleSend} sx={{ ml: 1, backgroundColor: '#7AB4D5', color: 'white', '&:hover': {backgroundColor: '#A394BF'}}}>
          <SendIcon />
        </IconButton>
      </Box>
    </Box>
  );
}

export default ChatbotPage;
