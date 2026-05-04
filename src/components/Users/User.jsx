import { useLoaderData } from "react-router";
import SingleUser from "./SingleUser";


const User = () => {
    const users = useLoaderData();

    // console.log(users);

    return (
        <div>
            <h2>User Data</h2>
            {
                users.map(user => <SingleUser key={user.id} user={user} />)
            }
        </div>
    );
};

export default User;