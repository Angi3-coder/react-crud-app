import React, { useState } from 'react';

const API = 'http://localhost:3001/users';

function AddUserForm() {
    //state of each field
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [role, setRole] = useState('');

    async function handleSubmit(e) {
        e.preventDefault();
        
        const newUser = {
            name: name,
            email: email,
            role: role
        };

        try {
            const res = await fetch(API, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(newUser)
            });

            const data=res.json();
            setName('');
            setEmail('');
            setRole('')
        } catch (err) {
            alert(err)
        }
        
    }


  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" name='name' value={name} onChange={e=>setName(e.target.value)} placeholder='Full name' required/>
        <input type="email" name='email' value={email} onChange={e=>setEmail(e.target.value)} placeholder='email adress' required/>
        <select name='role' value={role} onChange={e=>setRole(e.target.value)} required>
            <option value="" disabled hidden>Select an option</option>
            <option value='admin'>Admin</option>
            <option value='User'>User</option>
        </select>
        <button>Add User</button>

      </form>
    </div> 
  )
}

export default AddUserForm
