import {NavLink,Routes,Route} from 'react-router'
import "./App.css";
import UserList from "./UserList";
import UserAdd from './UserAdd';
import UserEdit from './UserEdit';


function App() {

  return (
    <div>
      <ul className='nav-list'>
        <li>
          <NavLink to="/">HOME</NavLink></li>
          <li><NavLink to="/add"> ADD USER</NavLink>
        </li>
      </ul>
      
      
      <Routes>
        <Route path ="/" element={<UserList />}  />
        <Route path ="/add" element={<UserAdd />}  />
         <Route path ="/edit/:id" element={<UserEdit />}  />

      </Routes>
    </div>
  );
}

export default App;

