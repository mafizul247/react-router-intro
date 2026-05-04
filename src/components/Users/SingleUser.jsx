import { Suspense, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import UserShow from "./UserShow";


const SingleUser = ({ user }) => {
    const [show, setShow] = useState(false);
    const [visistHome, setVisistHome] = useState(false);
    const navigate = useNavigate();
    const { id, name, email } = user;

    const userPromise = fetch(`https://jsonplaceholder.typicode.com/users/${id}`).then(res => res.json());

    if (visistHome) {
        return <Navigate to="/" />
    }

    return (
        <div>
            <h4>Name: {name}</h4>
            <h4>Email: {email}</h4>
            <Link to={`/users/${id}`}>User Details</Link>
            <button onClick={() => navigate(`/users/${id}`)}>User Navigate Details</button>
            <button onClick={() => setShow(!show)}>{show ? "Hide Info" : "Show Info"}</button>
            {show &&
                <Suspense fallback={<p>Loading Show ....</p>}>
                    <UserShow userPromise={userPromise} />
                </Suspense>
            }
            <button onClick={() => setVisistHome(true)}>Navigate Home</button>
        </div>
    );
};

export default SingleUser;