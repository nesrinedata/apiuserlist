import React from 'react'

function Userlist({ users }) {
  return (
    <div>
      <div className="page-title">Nos Contacts</div>
      {users.map((el) => (
        <div className="user-card" key={el.id}>
          <h1>{el?.name} ({el?.username})</h1>
        </div>
      ))}
    </div>
  );
}

export default Userlist;
