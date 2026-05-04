import { use } from "react";


const UserShow = ({userPromise}) => {
    const {name, username} = use(userPromise);
    return (
        <div>
            <p>Name: {name}</p>
            <p>User: {username}</p>
        </div>
    );
};

export default UserShow;