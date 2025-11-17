import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div>
      <h2>Home Page</h2>
      <Link to="/products">Go to Products</Link>
    </div>
  );
};

export default Home;
