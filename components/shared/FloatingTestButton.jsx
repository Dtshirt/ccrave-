'use client';

import { useState, useEffect } from 'react';

export default function FloatingTestButton() {
  const [isVisible, setIsVisible] = useState(false);
  const [isPulsing, setIsPulsing] = useState(true);

  useEffect(() => {
    // Animate in after a short delay
    const timer = setTimeout(() => setIsVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <style jsx>{`
        @keyframes floatBtn {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 8px rgba(250, 204, 21, 0.4), 0 4px 20px rgba(250, 204, 21, 0.2); }
          50% { box-shadow: 0 0 20px rgba(250, 204, 21, 0.7), 0 4px 30px rgba(250, 204, 21, 0.4); }
        }
        @keyframes badgeBounce {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.15); }
        }
        .floating-test-btn {
          position: fixed;
          bottom: 10px;
          right: 20px;
          z-index: 9999;
          animation: floatBtn 3s ease-in-out infinite;
          transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
          opacity: 0;
          transform: translateX(100px);
        }
        .floating-test-btn.visible {
          opacity: 1;
          transform: translateX(0);
        }
        .floating-test-btn a {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 22px;
          background: linear-gradient(135deg, #dc2626 0%, #991b1b 50%, #7f1d1d 100%);
          color: #fbbf24;
          font-weight: 700;
          font-size: 14px;
          letter-spacing: 0.5px;
          border-radius: 50px;
          text-decoration: none;
          border: 2px solid rgba(250, 204, 21, 0.5);
          position: relative;
          overflow: hidden;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .floating-test-btn a::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(255, 255, 255, 0.15) 50%,
            transparent 100%
          );
          background-size: 200% 100%;
          animation: shimmer 3s ease-in-out infinite;
        }
        .floating-test-btn.pulsing a {
          animation: pulseGlow 2s ease-in-out infinite;
        }
        .floating-test-btn a:hover {
          transform: scale(1.08);
          border-color: rgba(250, 204, 21, 0.9);
          box-shadow: 0 0 25px rgba(250, 204, 21, 0.6), 0 8px 32px rgba(220, 38, 38, 0.4);
        }
        .floating-test-btn a:hover .btn-icon {
          transform: rotate(15deg) scale(1.2);
        }
        .btn-icon {
          font-size: 20px;
          transition: transform 0.3s ease;
          flex-shrink: 0;
        }
        .btn-text {
          display: flex;
          flex-direction: column;
          line-height: 1.2;
        }
        .btn-text-main {
          font-size: 14px;
          font-weight: 800;
          text-transform: uppercase;
          color: #fde68a;
        }
        .btn-text-sub {
          font-size: 10px;
          font-weight: 500;
          color: rgba(253, 230, 138, 0.75);
          letter-spacing: 0.3px;
        }
        .free-badge {
          background: #facc15;
          color: #7f1d1d;
          font-size: 9px;
          font-weight: 900;
          padding: 2px 7px;
          border-radius: 20px;
          text-transform: uppercase;
          letter-spacing: 1px;
          animation: badgeBounce 2s ease-in-out infinite;
          flex-shrink: 0;
        }
        @media (max-width: 640px) {
          .floating-test-btn {
            bottom: 5px;
            right: 12px;
          }
          .floating-test-btn a {
            padding: 10px 16px;
            gap: 6px;
          }
          .btn-text-main {
            font-size: 12px;
          }
          .btn-text-sub {
            font-size: 9px;
          }
          .btn-icon {
            font-size: 16px;
          }
        }
      `}</style>

      <div className={`floating-test-btn ${isVisible ? 'visible' : ''} ${isPulsing ? 'pulsing' : ''}`}>
        <a
          href="https://testpanelcareercrave.indiacure.in/Home/MockTestList"
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => setIsPulsing(false)}
          onMouseLeave={() => setIsPulsing(true)}
          id="floating-test-button"
        >
          <span className="btn-icon">🎯</span>
          <span className="btn-text">
            <span className="btn-text-main">Start Mock Test</span>
            <span className="btn-text-sub">IIT · NEET</span>
          </span>
          <span className="free-badge">FREE</span>
        </a>
      </div>
    </>
  );
}
