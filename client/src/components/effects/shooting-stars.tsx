import { useEffect } from 'react';

export default function ShootingStars() {
  useEffect(() => {
    const container = document.querySelector('.starfield-container');
    if (!container) return;

    const createShootingStar = () => {
      // Remove any existing shooting stars
      const existingStars = container.querySelectorAll('.shooting-star-dynamic');
      existingStars.forEach(star => star.remove());

      // Create new shooting star
      const shootingStar = document.createElement('div');
      shootingStar.className = 'shooting-star-dynamic';
      
      // Random starting edge and position
      const edge = Math.floor(Math.random() * 4); // 0=top, 1=right, 2=bottom, 3=left
      let startX, startY, endX, endY, angle;
      
      switch(edge) {
        case 0: // From top
          startX = Math.random() * 100; // 0-100% across top
          startY = -5; // Start above viewport
          endX = Math.random() * 100; // Random end position
          endY = 105; // End below viewport
          angle = Math.random() * 60 - 30; // -30° to +30°
          break;
        case 1: // From right  
          startX = 105; // Start right of viewport
          startY = Math.random() * 100; // 0-100% down right side
          endX = -5; // End left of viewport
          endY = Math.random() * 100; // Random end position
          angle = Math.random() * 60 + 150; // 150° to 210°
          break;
        case 2: // From bottom
          startX = Math.random() * 100; // 0-100% across bottom
          startY = 105; // Start below viewport
          endX = Math.random() * 100; // Random end position
          endY = -5; // End above viewport
          angle = Math.random() * 60 + 210; // 210° to 270°
          break;
        case 3: // From left
          startX = -5; // Start left of viewport
          startY = Math.random() * 100; // 0-100% down left side
          endX = 105; // End right of viewport
          endY = Math.random() * 100; // Random end position
          angle = Math.random() * 60 + 30; // 30° to 90°
          break;
      }
      
      // Set starting position
      shootingStar.style.left = `${startX}%`;
      shootingStar.style.top = `${startY}%`;
      shootingStar.style.transform = `rotate(${angle}deg)`;
      
      // Store end position for animation
      shootingStar.dataset.endX = endX.toString();
      shootingStar.dataset.endY = endY.toString();
      
      container.appendChild(shootingStar);
      
      // Trigger animation
      setTimeout(() => {
        shootingStar.classList.add('shooting-star-active');
        // Animate to end position
        shootingStar.style.left = `${endX}%`;
        shootingStar.style.top = `${endY}%`;
        
        // Fade out near the end (meteors fade quickly as they burn up)
        setTimeout(() => {
          shootingStar.style.opacity = '0';
        }, 800); // Start fading at 67% of animation (realistic burn-up)
      }, 50);
      
      // Remove after animation completes
      setTimeout(() => {
        shootingStar.remove();
      }, 1500);
    };

    const scheduleNextStar = () => {
      // Random interval between 5-20 seconds (realistic sporadic meteor frequency)
      const minDelay = 5000;   // 5 seconds
      const maxDelay = 20000;  // 20 seconds
      const randomDelay = Math.random() * (maxDelay - minDelay) + minDelay;
      
      setTimeout(() => {
        createShootingStar();
        scheduleNextStar(); // Schedule the next one
      }, randomDelay);
    };

    // Start the first shooting star after a random initial delay
    const initialDelay = Math.random() * 8000 + 2000; // 2-10 seconds
    setTimeout(() => {
      createShootingStar();
      scheduleNextStar();
    }, initialDelay);

    // Cleanup function
    return () => {
      const existingStars = container.querySelectorAll('.shooting-star-dynamic');
      existingStars.forEach(star => star.remove());
    };
  }, []);

  return null; // This component doesn't render anything visible
}