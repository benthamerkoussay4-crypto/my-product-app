import React from "react";
import { Card, Container } from "react-bootstrap";

import Name from "./Name";
import Price from "./Price";
import Description from "./Description";
import Image from "./Image";

function App() {
  let firstName = "koussay";

  return (
    <Container className="mt-4">
      
      {/* CARD */}
      <Card className="p-3 text-center">
        <Image />
        <Name />
        <Price />
        <Description />
      </Card>

      {/* MESSAGE */}
      <h3 className="mt-3">
        {firstName ? `Hello, ${firstName}` : "Hello, there!"}
      </h3>

      {/* SHOW IMAGE IF NAME EXISTS */}
      {firstName && (
        <img
          src="https://picsum.photos/200"
          alt="extra"
          style={{ marginTop: "10px" }}
        />
      )}

    </Container>
  );
}

export default App;