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
          observer.disconnect(); // Stop observing once visible — pas besoin de ré-animer
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );

    const el = sectionRef.current;
    if (el) observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`page-section ${className}`}
      style={style}
    >
      <div className={`reveal-item ${isVisible ? "is-visible" : ""}`}>
        {children}
      </div>
    </section>
  );
}
