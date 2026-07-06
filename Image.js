import product from "./product";

function Image() {
  return <img src={product.image} alt="product" style={{ width: "200px" }} />;
}

export default Image;