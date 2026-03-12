import React, { useEffect, useRef } from 'react';

const InteractiveGrid = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let width, height;
    let points = [];
    const spacing = 50; 
    let mouse = { x: -1000, y: -1000 };
    let targetMouse = { x: -1000, y: -1000 };
    
    const init = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      
      points = [];
      const cols = Math.floor(width / spacing) + 2;
      const rows = Math.floor(height / spacing) + 2;

      for (let x = 0; x <= cols; x++) {
        for (let y = 0; y <= rows; y++) {
          points.push({
            originX: x * spacing,
            originY: y * spacing,
            x: x * spacing,
            y: y * spacing,
          });
        }
      }
    };
    
    init();
    window.addEventListener('resize', init);
    
    const handleMouseMove = (e) => {
      targetMouse.x = e.clientX;
      targetMouse.y = e.clientY;
    };
    
    const handleMouseLeave = () => {
      targetMouse.x = -1000;
      targetMouse.y = -1000;
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    
    let animationFrameId;
    
    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
      ctx.lineWidth = 1;
      
      const cols = Math.floor(width / spacing) + 2;
      const rows = Math.floor(height / spacing) + 2;
      
      // Smooth mouse movement for more organic wave
      mouse.x += (targetMouse.x - mouse.x) * 0.1;
      mouse.y += (targetMouse.y - mouse.y) * 0.1;

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        
        const dx = mouse.x - p.originX;
        const dy = mouse.y - p.originY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        const maxDist = 300; 
        
        if (dist < maxDist) {
          const force = Math.pow((maxDist - dist) / maxDist, 2); 
          const angle = Math.atan2(dy, dx);
          
          const targetX = p.originX - Math.cos(angle) * force * 50;
          const targetY = p.originY - Math.sin(angle) * force * 50;
          
          p.x += (targetX - p.x) * 0.12;
          p.y += (targetY - p.y) * 0.12;
        } else {
          p.x += (p.originX - p.x) * 0.08;
          p.y += (p.originY - p.y) * 0.08;
        }
      }
      
      // Draw horizontal lines
      for (let y = 0; y <= rows; y++) {
        ctx.beginPath();
        for (let x = 0; x <= cols; x++) {
          const idx = x * (rows + 1) + y;
          if (!points[idx]) continue;
          
          if (x === 0) {
            ctx.moveTo(points[idx].x, points[idx].y);
          } else {
            // Draw quadric bezier curve for smooth waves between nodes
            const prevIdx = (x - 1) * (rows + 1) + y;
            const prevP = points[prevIdx];
            const cx = (prevP.x + points[idx].x) / 2;
            const cy = (prevP.y + points[idx].y) / 2;
            ctx.quadraticCurveTo(prevP.x, prevP.y, cx, cy);
            if (x === cols) {
               ctx.lineTo(points[idx].x, points[idx].y);
            }
          }
        }
        ctx.stroke();
      }
      
      // Draw vertical lines
      for (let x = 0; x <= cols; x++) {
        ctx.beginPath();
        for (let y = 0; y <= rows; y++) {
          const idx = x * (rows + 1) + y;
          if (!points[idx]) continue;
          
          if (y === 0) {
            ctx.moveTo(points[idx].x, points[idx].y);
          } else {
            const prevIdx = x * (rows + 1) + (y - 1);
            const prevP = points[prevIdx];
            const cx = (prevP.x + points[idx].x) / 2;
            const cy = (prevP.y + points[idx].y) / 2;
            ctx.quadraticCurveTo(prevP.x, prevP.y, cx, cy);
            if (y === rows) {
               ctx.lineTo(points[idx].x, points[idx].y);
            }
          }
        }
        ctx.stroke();
      }
      
      animationFrameId = requestAnimationFrame(animate);
    };
    
    animate();
    
    return () => {
      window.removeEventListener('resize', init);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 z-0 pointer-events-none"
      style={{
        maskImage: 'radial-gradient(ellipse at center, black 10%, transparent 80%)',
        WebkitMaskImage: 'radial-gradient(ellipse at center, black 10%, transparent 80%)'
      }}
    />
  );
};

export default InteractiveGrid;
