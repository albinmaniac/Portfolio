import { useState } from 'react';

const Navbar = ({ items }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="fixed top-6 left-0 w-full z-50 flex justify-center items-center px-4">
      <div className="relative mx-auto">
        <nav>
          <ul className="flex space-x-4">
            {items.map((item, index) => (
              <li key={index} className={activeIndex === index ? 'active' : ''}>
                <a
                  href={item.href}
                  onClick={() => setActiveIndex(index)}
                  className="cursor-pointer"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default Navbar;
