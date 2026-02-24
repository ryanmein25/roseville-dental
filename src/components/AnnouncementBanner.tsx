'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const announcement = {
  text: "Now accepting new NHS and private patients — book your first appointment today!",
  link: "/new-patients",
  enabled: true,
};

export default function AnnouncementBanner() {
  const [isDismissed, setIsDismissed] = useState(true);

  useEffect(() => {
    const dismissed = sessionStorage.getItem('announcement-dismissed');
    if (!dismissed && announcement.enabled) {
      setIsDismissed(false);
    }
  }, []);

  const handleDismiss = () => {
    setIsDismissed(true);
    sessionStorage.setItem('announcement-dismissed', 'true');
  };

  if (isDismissed || !announcement.enabled) return null;

  return (
    <div className="bg-primary text-white text-center text-sm py-2 px-4 relative z-60">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-2">
        <a href={announcement.link} className="hover:underline">
          {announcement.text}
        </a>
        <button
          onClick={handleDismiss}
          className="absolute right-4 p-1 hover:bg-white/20 rounded transition-colors"
          aria-label="Dismiss announcement"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
