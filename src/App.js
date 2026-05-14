import AddUserForm from './AddUserForm';
import './App.css';
import UserList from './UserList';

function App() {


  return (
    <div className="App">
      <h1>User Manager</h1>
      <AddUserForm />
      <UserList />
    </div>
  );
}

export default App;
