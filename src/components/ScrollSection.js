"use client";

import React, { useRef, useEffect, useState } from "react";

export default function ScrollSection({ id, children, className = "", style = {} }) {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.25 // Déclenche l'animation quand 25% de la section apparaît
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`snap-section ${className}`}
      style={style}
    >
      <div className={`reveal-item ${isVisible ? "is-visible" : ""}`}>
        {children}
      </div>
    </section>
  );
}
