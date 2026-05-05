import { useState, useEffect } from 'react';
import List from './components/List';
import Details from './components/Details';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(
          'https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/hooks-context/use-effect/data/users.json'
        );
        
        if (!response.ok) {
          throw new Error('Ошибка загрузки');
        }
        
        const data = await response.json();
        setUsers(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleSelectUser = (user) => {
    setSelectedUser(user);
  };

  if (loading) {
    return (
      <div className="app">
        <div className="loading-screen">Загрузка...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <div className="error-screen">Ошибка: {error}</div>
      </div>
    );
  }

  return (
    <div className="app">
      <List
        users={users}
        onSelectUser={handleSelectUser}
        selectedUserId={selectedUser?.id}
      />
      {selectedUser && <Details info={selectedUser} />}
    </div>
  );
}

export default App;