import { useParams, Link } from "react-router-dom";

const ProductDetails = () => {
  const { id } = useParams(); // ✅ get product ID from the URL

  // Normally you'd fetch data here using the ID
  return (
    <div>
      <h2>Product Details Page</h2>
      <p>Showing details for Product ID: <strong>{id}</strong></p>
      <Link to="/products">Back to Products</Link>
    </div>
  );
};

export default ProductDetails;
 