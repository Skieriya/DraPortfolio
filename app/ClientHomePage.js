'use client';

import { useState, useRef } from 'react';

export default function ClientHomePage() {
  const audioRef = useRef(null);

  const handleDraClick = () => {
    // This function will play the audio on click.
    if (audioRef.current) {
      if (audioRef.current.paused) {
        audioRef.current.play().catch(error => {
          console.error("Audio playback failed:", error);
        });
      } else {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    }
  };

  return (
    <main style={{ position: 'relative', width: '100vw', height: '100vh', zIndex: 1 }}>
      <div 
        style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          zIndex: 10,
          color: 'black',
          fontSize: '1.8em',
          fontWeight: 'bold',
          fontFamily: 'CaniculeDisplay',
        }}
      >
        Cybersecurity{' '}
        <img
          src="/star.png"
          alt="Star"
          style={{
            display: 'inline-block',
            width: '40px',
            height: 'auto',
            verticalAlign: 'middle',
          }}
        />{' '}
        Poet
      </div>

      <div
        style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          zIndex: 10,
          color: 'black',
          fontSize: '2em',
          fontWeight: 'bold',
          fontFamily: 'CaniculeDisplay',
          textAlign: 'right',
        }}
      >
        Sorridi<br/>
        alla<br/>
        vita<br/>
        e<br/>
        la<br/>
        vita<br/>
        ti<br/>
        sorriderà
      </div>

      <div className="projects-container">
        Pr
        <img
          src="/star.png"
          alt="Star"
          style={{
            display: 'inline-block',
            margin: '0 5px',
            width: '60px',
            height: 'auto',
            verticalAlign: 'middle',
          }}
        />
        jects
      </div>

      {/*<img
        src="/ringb.png" 
        alt="Rotating Ring"
        style={{
          position: 'absolute',
          top: '35%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 1,
          width: '400px',
          height: '400px',
          animation: 'spin 15s linear infinite',
          filter:' drop-shadow(5px 5px 50px rgba(236, 22, 7, 0.86))',
        }}
      />

      <img
        src="dra.png"
        alt="Description of your main image"
        onClick={handleDraClick}
        className="dra-image"
      />

      <audio ref={audioRef} src="/thumak.mp3" preload="auto" /> */}
    
      </main>
  );
}