import { useState, useRef } from "react";
import "./Valentine.css";

export default function Valentine() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [accepted, setAccepted] = useState(false);
  const audioRef = useRef(null);
  const [showMsg , setShowMsg] = useState(false)

  const moveButton = () => {
    const x = Math.random() * 400 - 100;
    const y = Math.random() * 400 - 100;
    setPos({ x, y });
  };

  const handleYes = () => {
    setAccepted(true);
    audioRef.current.play();
  };

  const goBack = () =>{
    setAccepted(false)
    setPos({ x: 0, y: 0 })
  }

  return (
    <div className="container">
      <audio ref={audioRef} src="https://www.fesliyanstudios.com/play-mp3/387" />

      {/* floating hearts */}
      <div className="hearts">
  {Array.from({ length: 50 }).map((_, i) => (
    <span
      key={i}
      style={{
        left: Math.random() * 100 + "vw",
        fontSize: Math.random() * 20 + 15 + "px",
        animationDelay: Math.random() * 5 + "s"
      }}
    >
      💖
    </span>
  ))}
</div>


      {!accepted ? (
        <>
        <div className="card">
          <h1 className="title">Will you be my Valentine? 💌</h1>

          <div className="buttons">
            <button className="yes" onClick={handleYes}>
              Yes 😍
            </button>

            <button
              className="no"
              onMouseEnter={moveButton}
              onClick={ () => setShowMsg(true)}
              style={{
                transform: `translate(${pos.x}px, ${pos.y}px)`
              }}
            >
              No 😭
            </button>
              {
                showMsg && <p className="errorMsg">YOU CAN'T 😤 TRY AGAIN ❤️</p>
              }

          </div>
        </div>
        </>
      ) : (
        <div className="card">
        <h1 className="success">YAYYY ❤️ I knew it!!! 💍🥰 <br/> 
        Love You Begum ❤️ </h1>

        <video  autoPlay loop muted className="bgVideo">
            <source src="./videoplayback.mp4" type="video/mp4" />  
        </video>
        <button onClick={goBack} className="restart">Go Back Motu</button>
        </div>
      )}
    </div>
  );
}

