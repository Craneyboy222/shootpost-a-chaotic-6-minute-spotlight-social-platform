import React from 'react';
import { NavLink } from 'react-router-dom';

const Navigation: React.FC = () => {
  return (
    <nav>
      <ul className="flex space-x-4">
        <li>
          <NavLink to="/" className="hover:underline" activeClassName="underline">Home</NavLink>
        </li>
        <li>
          <NavLink to="/explore" className="hover:underline" activeClassName="underline">Explore</NavLink>
        </li>
        <li>
          <NavLink to="/profile" className="hover:underline" activeClassName="underline">Profile</NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navigation;
