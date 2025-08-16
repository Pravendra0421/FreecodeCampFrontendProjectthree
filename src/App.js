import React, { useState, useEffect } from 'react';
import './App.css';

// --- Drum Pad Data ---
// An array of objects, where each object represents a drum pad.
const drumPads = [
  {
    keyTrigger: 'Q',
    id: 'Heater-1',
    url: 'https://s3.amazonaws.com/freecodecamp/drums/Heater-1.mp3'
  },
  {
    keyTrigger: 'W',
    id: 'Heater-2',
    url: 'https://s3.amazonaws.com/freecodecamp/drums/Heater-2.mp3'
  },
  {
    keyTrigger: 'E',
    id: 'Heater-3',
    url: 'https://s3.amazonaws.com/freecodecamp/drums/Heater-3.mp3'
  },
  {
    keyTrigger: 'A',
    id: 'Heater-4',
    url: 'https://s3.amazonaws.com/freecodecamp/drums/Heater-4_1.mp3'
  },
  {
    keyTrigger: 'S',
    id: 'Clap',
    url: 'https://s3.amazonaws.com/freecodecamp/drums/Heater-6.mp3'
  },
  {
    keyTrigger: 'D',
    id: 'Open-HH',
    url: 'https://s3.amazonaws.com/freecodecamp/drums/Dsc_Oh.mp3'
  },
  {
    keyTrigger: 'Z',
    id: "Kick-n'-Hat",
    url: 'https://s3.amazonaws.com/freecodecamp/drums/Kick_n_Hat.mp3'
  },
  {
    keyTrigger: 'X',
    id: 'Kick',
    url: 'https://s3.amazonaws.com/freecodecamp/drums/RP4_KICK_1.mp3'
  },
  {
    keyTrigger: 'C',
    id: 'Closed-HH',
    url: 'https://s3.amazonaws.com/freecodecamp/drums/Cev_H2.mp3'
  }
];

// --- DrumPad Component ---
// Represents a single clickable drum pad.
const DrumPad = ({ pad, playSound }) => {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    // Function to handle keydown events
    const handleKeyDown = (e) => {
      if (e.key.toUpperCase() === pad.keyTrigger) {
        playSound(pad.keyTrigger, pad.id);
        activatePad();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    // Cleanup function to remove the event listener
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [pad.keyTrigger, pad.id, playSound]);

  // Function to add a temporary active style
  const activatePad = () => {
    setIsActive(true);
    setTimeout(() => setIsActive(false), 100); // Remove active style after 100ms
  };

  return (
    <div
      className={`drum-pad ${isActive ? 'active' : ''}`}
      id={pad.id}
      onClick={() => {
        playSound(pad.keyTrigger, pad.id);
        activatePad();
      }}
    >
      {pad.keyTrigger}
      <audio
        className="clip"
        id={pad.keyTrigger}
        src={pad.url}
      />
    </div>
  );
};

// --- Main App Component ---
function App() {
  const [display, setDisplay] = useState('');

  // Function to play the audio and update the display
  const playSound = (key, id) => {
    const audio = document.getElementById(key);
    if (audio) {
      audio.currentTime = 0; // Rewind to the start
      const playPromise = audio.play();

      if (playPromise !== undefined) {
        playPromise.catch(error => {
          // This catch block handles the interruption error gracefully,
          // preventing it from showing up in the console.
        });
      }
      
      setDisplay(id.replace(/-/g, ' ')); // Update display
    }
  };

  return (
    <div id="drum-machine">
      <div id="display">{display}</div>
      <div className="drum-pads-container">
        {drumPads.map(pad => (
          <DrumPad key={pad.id} pad={pad} playSound={playSound} />
        ))}
      </div>
    </div>
  );
}

export default App;
