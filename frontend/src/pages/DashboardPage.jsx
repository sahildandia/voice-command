import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useSpeechRecognition from '../hooks/useSpeechRecognition';
import useSpeechSynthesis from '../hooks/useSpeechSynthesis';
import api from '../services/api';

const DashboardPage = () => {
  const { transcript, listening, startRecognition, stopRecognition } = useSpeechRecognition();
  const { speak } = useSpeechSynthesis();
  const navigate = useNavigate();

  useEffect(() => {
    if (transcript) {
      processCommand(transcript);
    }
  }, [transcript]);

  const processCommand = async (command) => {
    try {
      const response = await api.post('/voice/process-command', { command });
      const intent = response.data;

      if (intent.action === 'send') {
        speak(`Do you confirm sending ${intent.amount} rupees to ${intent.receiver}?`);
        navigate('/confirm-payment', { state: { amount: intent.amount, receiver: intent.receiver } });
      } else if (intent.action === 'history') {
        navigate('/transactions');
      } else {
        speak("Sorry, I didn't understand that command.");
      }
    } catch (error) {
      console.error('Error processing command', error);
      speak('There was an error processing your command.');
    }
  };

  const handleStartCommand = () => {
    speak('Listening for your command.');
    startRecognition();
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <div className="mt-8">
        <button
          onClick={listening ? stopRecognition : handleStartCommand}
          className="px-4 py-2 text-white bg-blue-500 rounded"
        >
          {listening ? 'Stop Voice Command' : 'Start Voice Command'}
        </button>
        {listening && <p className="mt-4">Listening...</p>}
        {transcript && <p className="mt-4">Recognized Speech: {transcript}</p>}
      </div>
    </div>
  );
};

export default DashboardPage;
