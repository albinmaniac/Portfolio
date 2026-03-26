import PillNav from './PillNav';
import Logo from "./Logo";

function Navbar() {

  const createParticles = (x, y) => {
    const container = document.getElementById('particle-container');
    if (!container) return;

    for (let i = 0; i < 20; i++) {
      const particle = document.createElement('span');
      particle.style.position = 'absolute';
      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;
      particle.style.width = '6px';
      particle.style.height = '6px';
      particle.style.background = 'rgba(139,92,246,0.8)';
      particle.style.borderRadius = '50%';
      particle.style.pointerEvents = 'none';
      particle.style.transition = 'transform 0.6s ease, opacity 0.6s ease';
      particle.style.zIndex = '10';

      const angle = Math.random() * 2 * Math.PI;
      const distance = 60 + Math.random() * 40;

      container.appendChild(particle);

      requestAnimationFrame(() => {
        particle.style.transform = `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px)`;
        particle.style.opacity = '0';
      });

      setTimeout(() => {
        container.removeChild(particle);
      }, 600);
    }
  };

  return (
    <div className="fixed top-6 left-0 w-full z-50 flex justify-center pointer-events-auto">
      <div className="relative flex items-center justify-center w-full px-4 h-16">
        <div id="particle-container" className="absolute inset-0 pointer-events-none"></div>

        <div
          className="flex items-center justify-center gap-8 w-full"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            createParticles(x, y);
          }}
        >

            <PillNav
            
              items={[
                { label: 'Home', href: '#home' },
                { label: 'About', href: '#about' },
                { label: 'Projects', href: '#projects' },
                { label: 'Skills', href: '#skills' },
                { label: 'Education', href: '#education' },
                { label: 'Experience', href: '#experience' },
                { label: 'Blogs', href: '#blogs' },
                { label: 'Contact', href: '#contact' }
              ]}
              baseColor="rgba(255,255,255,0.04)"
              pillColor="rgba(255,255,255,0.12)"
              pillTextColor="#2dc25f"
              hoveredPillTextColor="#b78033"
              theme="dark"
              initialLoadAnimation={false}
            />
        </div>
      </div>

    </div>
  );
}

export default Navbar;