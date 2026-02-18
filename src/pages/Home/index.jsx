import "./style.css";
import Trash from "../../assets/trash.svg";
import api from "../../services/api";
import { useEffect, useState, useRef } from "react";

function Home() {
  const [users, setUsers] = useState([]);

  const nameRef = useRef();
  const ageRef = useRef();
  const emailRef = useRef();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await api.get("/users");
        setUsers(response.data);
      } catch (error) {
        console.error("Erro ao buscar usuários:", error);
      }
    };

    fetchUsers();
  }, []);

  async function createUsers() {
    await api.post("/users", {
      name: nameRef.current.value,
      age: ageRef.current.value,
      email: emailRef.current.value,
    });
  }

  async function deleteUsers(id) {
    await api.delete(`/users/${id}`);

    setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id));
  }

  return (
    <div className="container">
      <form>
        <h1>Cadastro de Usuário</h1>
        <input type="text" placeholder="Name" ref={nameRef} />
        <input type="number" placeholder="Age" ref={ageRef} />
        <input type="email" placeholder="Email" ref={emailRef} />
        <button type="submit" onClick={createUsers}>
          Cadastrar
        </button>
      </form>

      {users.map((user) => (
        <div key={user.id} className="card">
          <div>
            <p>
              Nome: <span>{user.name}</span>
            </p>
            <p>
              Idade: <span>{user.age}</span>
            </p>
            <p>
              Email: <span>{user.email}</span>
            </p>
          </div>

          <button onClick={() => deleteUsers(user.id)}>
            <img src={Trash} alt="Delete" />
          </button>
        </div>
      ))}
    </div>
  );
}

export default Home;
