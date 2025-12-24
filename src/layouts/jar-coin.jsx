import React from "react";

const CoinJar = () => {
  const jarWidth = 35; // fixed jar width
  const coinSize = 10; // coin size approx
  const coins = Array.from({ length: 40 }).map((_, i) => ({
    id: i,
    left: Math.random() * (jarWidth - coinSize), // within jar
    delay: (i * 0.3).toFixed(2),
    duration: (1 + Math.random() * 0.3).toFixed(2),
    topEnd: 45 + Math.random() * 10, // inside jar height adjust
    rotation: Math.random() > 0.5 ? 360 : -360,
  }));

  return (
    <>
      <div className="jar-wrapper">
        <img src="/assets/images/jar/jar.png" alt="Jar" className="jar-image" />

        <div className="coin-area">
          {coins.map((coin) => (
            <img
              key={coin.id}
              src="https://png.pngtree.com/png-clipart/20250206/original/pngtree-3d-money-gold-coin-png-image_19838360.png"
              className="coin"
              style={{
                left: `${coin.left}px`,
                animationDelay: `${coin.delay}s`,
                animationDuration: `${coin.duration}s`,
                "--topEnd": `${coin.topEnd}px`,
                "--spinDeg": `${coin.rotation}deg`,
              }}
              alt="Coin"
            />
          ))}
        </div>
      </div>

      <style>{`
        .jar-wrapper {
          position: relative;
          width: 35px; /* updated jar width */
          height: 60px;
          // margin-bottom: 0.5rem;
          padding-top:2px;
        }

        .jar-image {
          width: 100%;
          height: auto;
          z-index: 1;
          position: relative;
        }

        .coin-area {
          position: absolute;
          top: 0;
          left: 0; /* align with jar */
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 2;
        }

        .coin {
          position: absolute;
          top: -17px;
          width: 10px; /* match coinSize */
          height: 10px;
          opacity: 0;
          animation-name: fall;
          animation-timing-function: ease-out;
          animation-fill-mode: forwards;
          transform-origin: center;
        }

        @keyframes fall {
          0% {
            transform: translateY(-10px) rotate(0deg) scale(0.8);
            opacity: 0;
          }
          100% {
            transform: translateY(var(--topEnd)) rotate(var(--spinDeg)) scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </>
  );
};

export default CoinJar;
