function List({ users, onSelectUser, selectedUserId }) {
  return (
    <div className="list">
      <ul>
        {users.map(user => (
          <li
            key={user.id}
            className={selectedUserId === user.id ? 'active' : ''}
            onClick={() => onSelectUser(user)}
          >
            <span>{user.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default List;