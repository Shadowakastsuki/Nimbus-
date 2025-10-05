import React, { useEffect, useRef } from 'react';
import './App.css';

function App() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    const setCanvasDimensions = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setCanvasDimensions();

    let stars = [];
    const createStars = () => {
      stars = [];
      for (let i = 0; i < 200; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 2 + 0.5,
          alpha: Math.random(),
          twinkleSpeed: Math.random() * 0.015
        });
      }
    };
    createStars();
    
    let comet = {
      x: -200,
      y: Math.random() * canvas.height * 0.5,
      length: Math.random() * 300 + 200,
      speed: 15
    };
    const resetComet = () => {
        comet.x = -comet.length;
        comet.y = Math.random() * canvas.height * 0.8;
    };


    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw Stars
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      stars.forEach(star => {
        ctx.save();
        ctx.globalAlpha = Math.abs(Math.sin(star.alpha));
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        star.alpha += star.twinkleSpeed;
      });

      // Draw Comet
      const gradient = ctx.createLinearGradient(comet.x, comet.y, comet.x + comet.length, comet.y);
      gradient.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
      gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
      
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(comet.x, comet.y);
      ctx.lineTo(comet.x + comet.length, comet.y);
      ctx.stroke();

      comet.x += comet.speed;
      if (comet.x > canvas.width) {
          setTimeout(resetComet, 2000);
      }
    }

    let animationFrameId;
    const render = () => {
      draw();
      animationFrameId = window.requestAnimationFrame(render);
    };
    render();

    const handleResize = () => {
        setCanvasDimensions();
        createStars();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="App">
      <canvas ref={canvasRef} className="starry-sky"></canvas>
      <div className="cloud-scape">
        <div className="cloud cloud-1"></div>
        <div className="cloud cloud-2"></div>
        <div className="cloud cloud-3"></div>
      </div>
      <main className="content">
        <div className="gloomy-cloud gloomy-cloud-1"></div>
        <div className="gloomy-cloud gloomy-cloud-2"></div>
        
        {/* This new wrapper ensures text is on top of the gloomy clouds */}
        <div className="text-content">
          <h1 className="title">
            <span className="typewriter-text">NIMBUS</span>
          </h1>
          <p className="subtitle">Embark on Your Atmospheric Skies!</p>
          <button className="get-started-btn">
            GET STARTED
          </button>
        </div>
      </main>
    </div>
  );
}

export default App;