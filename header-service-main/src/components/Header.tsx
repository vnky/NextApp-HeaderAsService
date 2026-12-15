import React from 'react';

interface HeaderProps {
  xyz: string;
}

export default function Header({ xyz }: HeaderProps) {
  const handleClick = () => {
    alert('Header Service button clicked!');
  };

  return (
    <div className="header-container">
      <h1> I am Header Service Element: {xyz} </h1>

      <button onClick={handleClick}>
        Click
      </button>
    </div>
  );
}