import React, { useState, useEffect, useRef } from 'react';
import './EventsPageGamer.css';

const Events = () => {
  const [loaded, setLoaded] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hoveredCard, setHoveredCard] = useState(null);
  const [flippedCards, setFlippedCards] = useState(new Set());
  const containerRef = useRef(null);

  const handleRegister = (eventId) => {
    setFlippedCards(prev => new Set([...prev, eventId]));
  };

  const events = [
    {
      id: 1,
      title: "Hack-The-Box",
      date: "24 FEB 2026",
      category: "TECHNICAL",
      description: "Solving complex problems with innovative algorithms under time constraints",
      fullDescription: "Solving complex problems with innovative algorithms under time constraints. A challenging event that tests your problem-solving skills and coding abilities in a competitive environment.",
      level: "LEGENDARY",
      players: "2 MEMBERS",
      prize: "TBD",
      image: "💻",
      requirements: "Team of 2 members",
      duration: "4:00 PM – 6:30 PM"
    },
    {
      id: 2,
      title: "Blind Coding",
      date: "26 FEB 2026",
      category: "TECHNICAL",
      description: "Writing code without seeing the output, relying purely on logic and understanding",
      fullDescription: "Blind coding is writing code without seeing the output or running it, relying purely on logic and understanding. Test your coding skills without any visual feedback.",
      level: "EPIC",
      players: "INDIVIDUAL",
      prize: "TBD",
      image: "👁️",
      requirements: "Individual participation",
      duration: "4:00 PM – 6:30 PM"
    },
    {
      id: 3,
      title: "Witty Mindz",
      date: "23 FEB 2026",
      category: "NON-TECHNICAL",
      description: "A fast-paced battle of brains where logic, creativity, and quick thinking come together",
      fullDescription: "A fast-paced battle of brains where logic, creativity, and quick thinking come together to challenge your mind and teamwork skills. Perfect blend of fun and intellectual challenge.",
      level: "RARE",
      players: "2 MEMBERS",
      prize: "TBD",
      image: "🧠",
      requirements: "Team of 2 members",
      duration: "4:00 PM – 6:30 PM"
    },
    {
      id: 4,
      title: "Brand Sprint",
      date: "25 FEB 2026",
      category: "NON-TECHNICAL",
      description: "Transform a surprise product into a complete brand without any discussion",
      fullDescription: "A fast-paced team challenge where each member builds on the previous one's work to transform a surprise product into a complete brand without any discussion. Ultimate test of creativity and collaboration.",
      level: "MYTHIC",
      players: "3 MEMBERS",
      prize: "TBD",
      image: "🚀",
      requirements: "Team of 3 members",
      duration: "4:00 PM – 6:30 PM"
    },
    {
      id: 5,
      title: "Star of Thiran",
      date: "06 MAR 2026",
      category: "FLAGSHIP",
      description: "Answer thought-provoking questions and stage test in 2 rounds",
      fullDescription: "Flagship event – answer thought-provoking questions and stage test – 2 rounds. The ultimate competition for winners and runners of other events to showcase their overall excellence.",
      level: "LEGENDARY",
      players: "INDIVIDUAL",
      prize: "GRAND PRIZE",
      image: "⭐",
      requirements: "Winners and runners of other events",
      duration: "2:00 PM – 4:00 PM"
    }
  ];

  useEffect(() => {
    setLoaded(true);
    
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="events" className="gamer-container" ref={containerRef}>
      <div className="particles-bg">
        {[...Array(30)].map((_, i) => (
          <div key={i} className={`particle particle-${i % 6}`} />
        ))}
      </div>
      
      <div className="matrix-bg">
        {[...Array(80)].map((_, i) => (
          <div key={i} className={`matrix-char char-${i % 10}`}>
            {Math.random() > 0.5 ? '1' : '0'}
          </div>
        ))}
      </div>
      
      <div 
        className="cursor-glow" 
        style={{
          left: mousePos.x - 100,
          top: mousePos.y - 100
        }}
      />

      <header className="gamer-header">
        <div className="title-container">
          <h1 className="gamer-title" data-text="THIRAN EVENTS">
            <span className="title-cyber">THIRAN</span>
            <span className="title-events">EVENTS</span>
          </h1>
          <div className="title-underline"></div>
        </div>
        <p className="gamer-subtitle">TECHNICAL & NON-TECHNICAL COMPETITIONS</p>
      </header>

      <div className="events-arena all-events">
        <div className="events-grid">
          {events.map((event, index) => (
            <div
              key={event.id}
              className={`event-card-gamer ${loaded ? 'spawn-in' : ''} ${hoveredCard === event.id ? 'expanded' : ''} ${flippedCards.has(event.id) ? 'flipped' : ''}`}
              style={{ '--delay': `${index * 0.2}s` }}
              onMouseEnter={() => setHoveredCard(event.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="card-inner">
                <div className="card-front">
                  <div className="card-glow"></div>
                  <div className="card-scan-line"></div>
                  <div className="card-header-gamer">
                    <div className="event-level pulse-glow">{event.level}</div>
                    <div className="event-icon-gamer floating">{event.image}</div>
                    <div className="level-progress">
                      <div className="progress-bar"></div>
                    </div>
                  </div>
                  
                  <div className="card-body-gamer">
                    <div className="event-category-gamer">{event.category}</div>
                    <h3 className="event-title-gamer">{event.title}</h3>
                    <p className="event-desc-gamer">
                      {hoveredCard === event.id ? event.fullDescription : event.description}
                    </p>
                    
                    {hoveredCard === event.id && (
                      <div className="expanded-details">
                        <div className="detail-row">
                          <span className="detail-label">Requirements:</span>
                          <span className="detail-value">{event.requirements}</span>
                        </div>
                        <div className="detail-row">
                          <span className="detail-label">Duration:</span>
                          <span className="detail-value">{event.duration}</span>
                        </div>
                      </div>
                    )}
                    
                    <div className="event-stats">
                      <div className="stat-item">
                        <span className="stat-label">DATE</span>
                        <span className="stat-value">{event.date}</span>
                      </div>
                      <div className="stat-item">
                        <span className="stat-label">PLAYERS</span>
                        <span className="stat-value">{event.players}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="card-footer-gamer">
                    <button 
                      className="join-battle-btn neon-btn"
                      onClick={() => handleRegister(event.id)}
                    >
                      <span className="btn-text">REGISTER</span>
                      <div className="btn-glow"></div>
                    </button>
                    <div className="card-effects">
                      <div className="hologram-line"></div>
                      <div className="energy-core"></div>
                    </div>
                  </div>
                </div>
                
                <div className="card-back">
                  <div className="registration-content">
                    <div className="success-icon">✓</div>
                    <h3 className="registration-title">REGISTRATION SUCCESSFUL!</h3>
                    <p className="registration-message">You have successfully registered for {event.title}</p>
                    <div className="registration-details">
                      <div className="reg-detail">
                        <span>Event ID:</span>
                        <span>#{event.id.toString().padStart(4, '0')}</span>
                      </div>
                      <div className="reg-detail">
                        <span>Date:</span>
                        <span>{event.date}</span>
                      </div>
                    </div>
                    <button className="back-btn" onClick={() => setFlippedCards(prev => {
                      const newSet = new Set(prev);
                      newSet.delete(event.id);
                      return newSet;
                    })}>BACK TO EVENT</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;
