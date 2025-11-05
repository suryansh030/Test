import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import ShinyText from './components/ShinyText';
import BlurText from './components/BlurText';
import Orb from './components/Orb';
import TargetCursor from './components/TargetCursor';

function App() {
  const [showPopup, setShowPopup] = useState(false);

  const handleClick = () => {
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 4000); // popup stays visible for 4 seconds
  };

  return (
    <>
      {/* Custom target cursor */}
      <TargetCursor spinDuration={2} hideDefaultCursor={true} />

      <ShinyText 
        text="Just some shiny text!" 
        disabled={false} 
        speed={5} 
        className='custom-class' 
      />

      <BlurText
        text="Isn't this so cool?!"
        delay={150}
        animateBy="words"
        direction="top"
        onAnimationComplete={() => {}}
        className="text-2xl mb-8"
      />

      {/* First Orb container */}
      <div style={{ width: '100%', height: '600px', position: 'relative' }}>
        <Orb
          hoverIntensity={0.5}
          rotateOnHover={true}
          hue={0}
          forceHoverState={false}
        />
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            color: 'white',
            fontSize: '24px',
            fontWeight: 'bold',
            pointerEvents: 'none'
          }}
        >
          hey there, teri mkc!
        </div>
      </div>

      {/* Second Orb container with button and popup */}
      <div style={{ width: '100%', height: '600px', position: 'relative' }}>
        <Orb
          hoverIntensity={0.5}
          rotateOnHover={true}
          hue={0}
          forceHoverState={false}
        />

        {/* Centered text inside orb */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -60%)',
            color: 'white',
            fontSize: '24px',
            fontWeight: 'bold',
            pointerEvents: 'none',
            userSelect: 'none',
            textAlign: 'center',
            width: '100%',
          }}
        >
          hey there, teri mkc!
        </div>

        {/* Button inside orb */}
        <div
          style={{
            position: 'absolute',
            top: '65%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 10,
          }}
        >
          <button className="orb-button cursor-target" onClick={handleClick}>
            Click me!
          </button>
        </div>

        {/* Popup that appears on click */}
        {showPopup && (
          <div className="popup-rkb">
            rkb
          </div>
        )}
      </div>
    </>
  );
}

export default App;
