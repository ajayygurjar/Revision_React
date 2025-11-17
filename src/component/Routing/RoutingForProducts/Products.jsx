import { Link } from "react-router-dom";

const Products = () => {
  const productList = [
    { id: 1, name: "Laptop" },
    { id: 2, name: "Phone" },
    { id: 3, name: "Headphones" },
  ];

  return (
    <div>
      <h2>Products Page</h2>
      <ul>
        {productList.map((product) => (
          <li key={product.id}>
            {/* 👇 Link to dynamic route */}
            <Link to={`/product/${product.id}`}>{product.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Products;
