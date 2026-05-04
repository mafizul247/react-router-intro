import {  NavLink } from "react-router";


const Header = () => {
    return (
        <div className="header">
            <h2>React</h2>
            <NavLink to={'/'} className={({isActive}) => isActive ? "active" : "notActive"}>Home</NavLink>
            <NavLink to={'/about'} className={({isActive}) => isActive ? "active" : "notActive"}>About</NavLink>
            <NavLink to={'/users'} className={({isActive}) => isActive ? "active" : "notActive"}>Users</NavLink>
            <NavLink to={'/users2'} className={({isActive}) => isActive ? "active" : "notActive"}>Users2</NavLink>
        </div>
    );
};

export default Header;