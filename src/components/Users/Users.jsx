import { use } from "react";


const Users = ({ userPromise }) => {
    const users = use(userPromise);

    console.log(users);

    return (
        <div>
            <h2>Users 2 Data {users.length}</h2>
        </div>
    );
};

export default Users;