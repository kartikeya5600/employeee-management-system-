import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

function UserEdit() {
  const { id } = useParams();
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");

  const url = "http://localhost:3000/users/" + id;
  const navigate = useNavigate();

  const getUserData = async () => {
    try {
      let response = await fetch(url);
      response = await response.json();
      console.log(response);
      setName(response.name || "");
      setAge(response.age?.toString() || "");
      setEmail(response.email || "");
    } catch (err) {
      console.error("Failed to fetch user:", err);
    }
  };

  useEffect(() => {
    getUserData();
  }, [id]);

  const UpdateUserData = async () => {
    try {
      let response = await fetch(url, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, age: Number(age), email }),
      });
      response = await response.json();
      console.log(response);
      alert("User updated successfully!");
      navigate("/");
    } catch (err) {
      console.error("Update failed:", err);
      alert("Failed to update user!");
    }
  };

  return (
    <div className="user-edit-container">
      <div className="user-edit-box">
        <h1>User Edit Page</h1>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter new name"
        />
        <input
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          placeholder="Enter new age"
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter new email"
        />
        <button onClick={UpdateUserData}>Update User</button>
      </div>
    </div>
  );
}

export default UserEdit;
