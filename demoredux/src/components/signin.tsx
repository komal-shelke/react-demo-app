import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate();
    const [user, setUser] = useState({ username: "mahesh", password: "mahesh@123" });
    const OnTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const replicaUser = { ...user };
        const name = e.target.name as keyof typeof user;
        replicaUser[name] = e.target.value;
        setUser(replicaUser);
    }

    const SignIn = () => {
        axios.post('http://localhost:9990/signin', user).then((result) => {
            if (result.data.jwtoken != undefined) {
                localStorage.setItem("token", result.data.jwtoken);
                localStorage.setItem("isLoggedIn", "true");
                navigate('/about', { replace: true })
            } else {
                localStorage.removeItem("isLoggedIn");
            }
        }).catch((err) => {
            console.log(err);
        });
    }

    return (<>
        <h1>User Name:</h1>
        <input type="text" name="username" value={user.username}
            onChange={OnTextChange} />
        <hr />
        <h1>Password:</h1>
        <input type="password" name="password" value={user.password}
            onChange={OnTextChange} />
        <hr />
        <button onClick={SignIn}>Login</button>
    </>);
}

export default Login;