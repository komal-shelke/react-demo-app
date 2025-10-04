import type { FunctionComponent } from "react";
import { Link, Route, Routes } from "react-router-dom";
import Home from "./home";
import About from "./about";
import Login from "./signin";

const Launcher: FunctionComponent= () => {
    return (<>
                    <Link to={"/"}>Add</Link> { " | "}
                    <Link to={"/about"}>Display</Link> { " | "}
                    <Link to={"/signin"}>Sign in</Link> { " | "}
                    <hr></hr>
                        <Routes>
                            <Route path="/" element={<Home/>}/>
                            <Route path="/about" element={<About/>}/>
                            <Route path="/signin" element={<Login/>}/>
                        </Routes>
                    <hr></hr>
            </>);
}
 
export default Launcher;