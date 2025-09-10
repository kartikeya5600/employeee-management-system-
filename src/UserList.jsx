import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import "./App.css";

function UserList() {
  const [userData, setUserData] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const url = "http://localhost:3000/users";

  useEffect(() => {
    setLoading(true);
    getUserData();
  }, []);

  const getUserData = async () => {
    let response = await fetch(url);
    response = await response.json();
    setUserData(response);
    setLoading(false);
  };

  const deleteUser = async (id) => {
    let response = await fetch(url + "/" + id, {
      method: "delete",
    });
    response = await response.json();
    if (response) {
      alert("Deleted record");
      getUserData();
    }
  };

  const editUser = (id) => {
    navigate("/edit/" + id);
  };

  return (
    <>
      <h1>Employee List</h1>

      {!loading ? (
        <table className="employee-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Email</th>
              <th>Action</th>
              <th>Edit</th>
            </tr>
          </thead>
          <tbody>
            {userData.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.age}</td>
                <td>{user.email}</td>
                <td>
                  <button
                    style={{ height: "30px", width: "90px" }}
                    onClick={() => deleteUser(user.id)}
                  >
                    Delete
                  </button>
                </td>
                <td>
                  <button
                    style={{ height: "30px", width: "90px" }}
                    onClick={() => editUser(user.id)}
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <h1>Loading screen...</h1>
      )}
    </>
  );
}

export default UserList;
