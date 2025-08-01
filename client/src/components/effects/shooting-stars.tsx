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
      
      // Random starting position (top 60% of screen)
      const randomTop = Math.random() * 60 + 10; // 10% to 70% from top
      shootingStar.style.top = `${randomTop}%`;
      
      // Random rotation angle between -25deg and -65deg for realistic trajectory
      const angles = [-25, -35, -45, -55, -65];
      const randomAngle = angles[Math.floor(Math.random() * angles.length)];
      shootingStar.style.transform = `rotate(${randomAngle}deg)`;
      
      container.appendChild(shootingStar);
      
      // Trigger animation
      setTimeout(() => {
        shootingStar.classList.add('shooting-star-active');
      }, 50);
      
      // Remove after animation completes
      setTimeout(() => {
        shootingStar.remove();
      }, 4500);
    };

    const scheduleNextStar = () => {
      // Random interval between 8-25 seconds (realistic meteor frequency)
      const minDelay = 8000;  // 8 seconds
      const maxDelay = 25000; // 25 seconds
      const randomDelay = Math.random() * (maxDelay - minDelay) + minDelay;
      
      setTimeout(() => {
        createShootingStar();
        scheduleNextStar(); // Schedule the next one
      }, randomDelay);
    };

    // Start the first shooting star after a random initial delay
    const initialDelay = Math.random() * 10000 + 3000; // 3-13 seconds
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