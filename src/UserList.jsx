import React, { useEffect, useState } from 'react';
import './UserList.css';

const API = 'http://localhost:3001/users'

function UserList() {
    // 1. state: store our data, loading flag and error message
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [role, setRole] = useState('');

    const [editingUser, setEditingUser] = useState(null); 
    // 2. useEffect - run code after render(timers, API calls)
    // useEffect(callback, [dependencies])
    /*
    useEffect(() => {
        setLoading(true)
        fetch(API)
            .then(res => res.json())
            .then(data => {
                setUsers(data)
                setLoading(false)
            })
            .catch(err => setError(err))
    }, []) // only once on mount
    */

    useEffect(() => {
        fetchUser();
    }, []);

    async function fetchUser() {
        try {
            setLoading(true);
            const res = await fetch(API);

            // check res if the request suceeded
            if (!res.ok) throw new Error('Failed to fetch users');

            const data = await res.json();
            setUsers(data);
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    }

    // Handle error and loading state
    if (loading) return <p>Loading ...</p>
    if (error) return <p style={{ color: 'red' }}>Error: {error}</p>


    //UPDATE
    function handleEdit(user) {
        setEditingUser(user);
        setName(user.name);
        setEmail(user.email);
        setRole(user.role);   
    };

    //---submit to API---
    async function handleEditSubmit(e) {
        e.preventDefault();
        try{
            const res = await fetch(`${API}/${editingUser.id}`, {
                method: 'PUT',
                headers: {'Content-type': 'application/json'},
                body: JSON.stringify({id:editingUser.id, name, email, role})
            });

            if (!res.ok) throw new Error('Update failed');
            const updateduser = await res.json();
            
            setUsers(prev=> prev.map(user=> user.id === updateduser.id ? updateduser: user));

            setEditingUser(null);


        } catch (err){
            alert(err)
        }
        
    }

    //---------------DELETE-------------
    async function handleDelete(id) {
        try{
            const res = await fetch(`${API}/${id}`, {
                method: 'DELETE'
            })
            if (!res.ok) throw new Error('Delete failed!');

            // remove deleted from state
            setUsers(prev=> prev.filter(user => user.id !== id))
            
        } catch (err){
            alert(err)
        }
        
    }


    return (
        <div>
            <h3>Users ({users.length})</h3>
            <ul id='user-list'>
                {users.length > 0 ? users.map(user => (
                    <li key={user.id} style={{ border: '1px solid grey', borderRadius: '5px', margin: '5px', padding: '5px' }} >
                        <strong>{user.name}</strong> - {user.email} [{user.role}]
                        <button onClick={() => handleEdit(user)}>Edit</button>
                        <button onClick={()=> handleDelete(user.id)}>Delete</button>
                    </li>
                )) : <p>No users</p>}
            </ul>

            {editingUser && (
                <form onSubmit={handleEditSubmit}>
                    <input type="text" name='name' value={name} onChange={e => setName(e.target.value)} placeholder='Full name' required />
                    <input type="email" name='email' value={email} onChange={e => setEmail(e.target.value)} placeholder='email adress' required />
                    <select name='role' value={role} onChange={e => setRole(e.target.value)} required>
                        <option value="" disabled hidden>Select an option</option>
                        <option value='admin'>Admin</option>
                        <option value='User'>User</option>
                    </select>
                    <button>Save Changes</button>
                    <button type='button' onClick={()=> setEditingUser(null)}>Cancel</button>
                </form>
            )}
        </div>
    )
}

export default UserList
