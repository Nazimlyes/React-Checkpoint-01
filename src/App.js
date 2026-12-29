import React from 'react';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Name from './Name';
import Price from './Price';
import Description from './Description';
import Image from './Image';

const firstName = "Nazim";
const welcomeBadgeImage =
  "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=400&q=80";

function App() {
  const hasName = Boolean(firstName && firstName.trim());

  return (
    <div className="checkpoint-page d-flex flex-column align-items-center justify-content-center">
      <Card className="product-card">
        <Image />
        <Card.Body className="p-4">
          <Name />
          <Price />
          <Description />
          <Button variant="primary" className="w-100 mt-3 rounded-pill">
            Add to Cart
          </Button>
        </Card.Body>
      </Card>

      <div className="greeting-box">
        <p className="greeting-text">
          {hasName ? `Hello, ${firstName}` : "Hello, there!"}
        </p>
        {hasName && (
          <img
            src={welcomeBadgeImage}
            alt={`Welcome ${firstName}`}
            className="greeting-badge-img"
          />
        )}
      </div>
    </div>
  );
}

export default App;
