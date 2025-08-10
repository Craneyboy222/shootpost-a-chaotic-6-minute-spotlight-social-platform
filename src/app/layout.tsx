import React from 'react';

const Layout = ({ children }) => {
  return (
    <div>
      <header>
        <h1>Messy Bedroom Network</h1>
      </header>
      <main>{children}</main>
      <footer>
        <p>&copy; 2025 Messy Bedroom Network</p>
      </footer>
    </div>
  );
};

export default Layout;