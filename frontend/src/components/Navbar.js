import React from 'react';
import styled from 'styled-components';
import { Link, useLocation } from 'react-router-dom';

const NavbarContainer = styled.nav`
  background: #18191a;
  color: #fff;
  display: flex;
  align-items: center;
  padding: 0 2rem;
  border-radius: 1rem 1rem 0 0;
  box-shadow: 0 0 10px #00ff6a;
`;

const Logo = styled.div`
  font-weight: bold;
  font-size: 1.3rem;
  color: #fff;
  margin-right: 2rem;
  display: flex;
  align-items: center;
  &::before {
    content: '♫';
    color: #00ff6a;
    margin-right: 0.5rem;
  }
`;

const Menu = styled.div`
  display: flex;
  gap: 2rem;
  flex: 1;
`;

const MenuItem = styled(Link)`
  color: #fff;
  text-decoration: none;
  font-weight: ${({ active }) => (active ? 'bold' : 'normal')};
  border-bottom: ${({ active }) => (active ? '2px solid #00ff6a' : 'none')};
  &:hover {
    color: #00ff6a;
  }
`;

const UserStatus = styled.div`
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const StatusDot = styled.span`
  width: 10px;
  height: 10px;
  background: #00ff6a;
  border-radius: 50%;
  display: inline-block;
`;

export default function Navbar() {
  const location = useLocation();
  return (
    <NavbarContainer>
      <Logo>NeonMusic</Logo>
      <Menu>
        {["/", "/now-playing", "/playlist", "/genres", "/settings"].map((path, i) => (
          <MenuItem
            key={path}
            to={path}
            active={location.pathname === path ? 1 : 0}
          >
            {["Home", "Now Playing", "Playlist", "Genres", "Settings"][i]}
          </MenuItem>
        ))}
      </Menu>
      <UserStatus>
        <StatusDot title="Online" />
        {/* Add icons for menu/settings here */}
      </UserStatus>
    </NavbarContainer>
  );
}
