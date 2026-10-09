"use client"
import React from 'react';

export default function GaticosCaminando() {
  return (
    <div className="fixed bottom-0 left-0 w-full overflow-hidden pointer-events-none z-50 h-24 flex items-end">
      <style>{`
        /* Movimiento de derecha (120vw) a izquierda (-20vw) */
        @keyframes walkAcross {
          0% { transform: translateX(120vw); }
          100% { transform: translateX(-20vw); }
        }
        
        
        .cats-container {
          display: inline-flex;
          align-items: flex-end;
          gap: 2rem; /* Espacio entre los dos gaticos */
          animation: walkAcross 20s linear infinite;
        }
        
        .cat-step {
          width: 60px;
          height: auto;
          object-fit: contain;
          animation: bounce 0.4s infinite alternate;
        }
        
        .cat-follower {
          animation-delay: 0.2s; /* El segundo gato da el paso un poco después */
        }
      `}</style>
      
      <div className="cats-container">
        {/* Aquí están los gaticos */}
        <img src="/gallery/gatosinfondo.gif" alt="Nuestro gatico 1" className="cat-step" />
      </div>
    </div>
  );
}