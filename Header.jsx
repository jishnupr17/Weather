import React from 'react';
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';

const Header = () => {
  return (
    <Navbar className="bg-body-tertiary">
      <Container style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '1rem' }}>
        <Navbar.Brand href="#">
          <img
            alt="weather icon"
            src="https://cdn-icons-png.flaticon.com/512/7225/7225855.png"
            width="50"
            height="50"
            className="d-inline-block align-middle"
          />
          <span style={{ marginLeft: '1rem',fontFamily:' sans-serif', fontSize: '1.rem' }}>Weather-App</span>
        </Navbar.Brand>
      </Container>
    </Navbar>
  );
};

export default Header;


