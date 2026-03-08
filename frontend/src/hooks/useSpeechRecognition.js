import { useState, useEffect } from 'react';

const useSpeechRecognition = () => {
  const [transcript, setTranscript] = useState('');
  const [listening, setListening] = useState(false);
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();

  recognition.continuous = true;
  recognition.interimResults = true;

  useEffect(() => {
    recognition.onresult = (event) => {
      let finalTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        }
      }
      setTranscript(finalTranscript);
    };

    recognition.onend = () => {
      setListening(false);
    };

    return () => {
      recognition.stop();
    };
  }, [recognition]);

  const startRecognition = () => {
    setListening(true);
    recognition.start();
  };

  const stopRecognition = () => {
    setListening(false);
    recognition.stop();
  };

  return { transcript, listening, startRecognition, stopRecognition };
};

export default useSpeechRecognition;
