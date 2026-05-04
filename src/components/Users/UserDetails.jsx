import { useLoaderData, useNavigate, useParams } from "react-router";


const UserDetails = () => {
    const user = useLoaderData();
    const navigate = useNavigate();
    const { id } = useParams();
    // console.log(user)
    console.log(id);
    const { name, email } = user;

    return (
        <div>
            <h3>User Details</h3>
            <h4>{name}</h4>
            <h4>{email}</h4>
            <button onClick={() => navigate(-1)}>Go Back</button>
        </div>
    );
};

export default UserDetails;