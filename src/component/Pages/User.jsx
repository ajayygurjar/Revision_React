// User.js
import { useParams } from "react-router-dom";

const User = () => {
  // ✅ Extract dynamic parameter from the URL
  const { id } = useParams();

  return (
    <div>
      <h2>User Profile</h2>
      <p>Showing details for user with ID: <strong>{id}</strong></p>
    </div>
  );
};

export default User;
