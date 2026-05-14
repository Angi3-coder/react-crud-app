import React from 'react';

const API = 'http://localhost:3001/users';


function EditUserForm({user}) {
    //initial state
    const [name, setName] = useState(user.name);
    const [email, setEmail] = useState(user.email);
    const [role, setRole] = useState(user.role);
    


    return (
        <div>

            <form>
                <input type="text" name='name' value={name} onChange={e => setName(e.target.value)} placeholder='Full name' required />
                <input type="email" name='email' value={email} onChange={e => setEmail(e.target.value)} placeholder='email adress' required />
                <select name='role' value={role} onChange={e => setRole(e.target.value)} required>
                    <option value="" disabled hidden>Select an option</option>
                    <option value='admin'>Admin</option>
                    <option value='User'>User</option>
                </select>
                <button>Save Changes</button>
            </form>

        </div>
    )
}

export default EditUserForm
