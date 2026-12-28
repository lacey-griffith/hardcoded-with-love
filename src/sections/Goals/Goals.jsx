import React from 'react';
import './goals.css';

function Goals() {
  const path = [
    { name: 'Security+', why: 'for the foundations' },
    { name: 'OSCP', why: 'for the hands-on hacking' },
    { name: 'CISSP', why: 'for the big picture' },
  ];

  return (
    <section id="goals" className="goals-container neon-orange section-parent">
      <span className="doodle" style={{ top: '8px', right: '14px', transform: 'rotate(8deg)' }}>☆</span>
      <h2>Where I'm Headed</h2>
      <p>
        I build things. Next, I want to learn how to break them (with permission)
        so I can build them safer.
      </p>
      <p className="goals-goal">
        <strong>The goal:</strong> penetration tester
      </p>
      <h3>The path:</h3>
      <ol className="goals-path" role="list">
        {path.map((step, i) => (
          <li className="goals-step" key={step.name}>
            <span className="goals-number" aria-hidden="true">{i + 1}</span>
            <span><strong>{step.name}</strong> {step.why}</span>
          </li>
        ))}
      </ol>
      <p>
        Developer first, security next. Always learning. Always building.
      </p>
    </section>
  );
}

export default Goals;
