'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem('cookie-consent', 'all');
    setIsVisible(false);
  };

  const handleEssentialOnly = () => {
    localStorage.setItem('cookie-consent', 'essential');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-16 lg:bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 shadow-lg p-4 sm:p-6">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="text-sm text-text-primary font-medium mb-1">We Use Cookies</p>
          <p className="text-sm text-text-secondary">
            We use cookies to improve your experience and analyse site traffic. See our{' '}
            <Link href="/privacy-policy" className="text-primary underline">Privacy Policy</Link> for details.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={handleEssentialOnly}
            className="px-4 py-2 text-sm font-medium text-text-secondary border border-gray-300 rounded-full hover:bg-surface transition-colors"
          >
            Essential Only
          </button>
          <button
            onClick={handleAcceptAll}
            className="px-4 py-2 text-sm font-semibold text-white bg-primary rounded-full hover:bg-primary-light transition-colors"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}
