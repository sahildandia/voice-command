import { useState } from 'react';

const useSpeechSynthesis = () => {
  const [speaking, setSpeaking] = useState(false);
  const synth = window.speechSynthesis;

  const speak = (text) => {
    if (synth.speaking) {
      console.error('Speech synthesis is already speaking.');
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.onend = () => {
      setSpeaking(false);
    };
    utterance.onerror = (err) => {
      console.error('Speech synthesis error', err);
      setSpeaking(false);
    };
    setSpeaking(true);
    synth.speak(utterance);
  };

  return { speaking, speak };
};

export default useSpeechSynthesis;
