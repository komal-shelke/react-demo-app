import type { FunctionComponent } from "react";
import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addName, updateEntry } from "../redux/slice";
import { useNavigate, useLocation } from "react-router-dom";

const Home: FunctionComponent = () => {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  // If navigated here with state (from About->Edit), prefill fields.
  useEffect(() => {
    // location.state may be undefined or have fields { reduxIndex, name, address }
    const state = location.state as
      | undefined
      | { reduxIndex?: number; name?: string; address?: string };
    if (state && typeof state.name === "string") {
      setName(state.name);
    }
    if (state && typeof state.address === "string") {
      setAddress(state.address);
    }
  }, [location.state]);

  const handleAdd = () => {
    const trimmedName = name.trim();
    const trimmedAddress = address.trim();
    if (trimmedName === "" && trimmedAddress === "") return;

    // If we were navigated here with a reduxIndex, perform update instead
    const state = location.state as
      | undefined
      | { reduxIndex?: number; name?: string; address?: string };

    // If state indicates this came from the API, call the API PUT endpoint
    const apiState = location.state as
      | undefined
      | { fromApi?: boolean; apiNo?: number; reduxIndex?: number };

    if (apiState && apiState.fromApi && typeof apiState.apiNo === "number") {
      const token = localStorage.getItem("token");
      if (!token) {
        console.error("No token found, please login");
      } else {
        fetch(`http://localhost:9990/emps/${apiState.apiNo}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ Name: trimmedName, Address: trimmedAddress }),
        })
          .then((res) => {
            if (!res.ok) throw new Error("Failed to update API entry");
            return res.json();
          })
          .then(() => {
            // navigate back to about; About component will re-fetch when mounted
            navigate("/about", { replace: true });
          })
          .catch((err) => console.error("Error updating API entry:", err));
      }
      return;
    }

    if (state && typeof state.reduxIndex === "number") {
      dispatch(
        updateEntry({ index: state.reduxIndex, name: trimmedName, address: trimmedAddress })
      );
    } else {
      dispatch(addName({ name: trimmedName, address: trimmedAddress }));
    }

    setName(""); // clear inputs
    setAddress("");
    // go back to list
    navigate("/about", { replace: true });
  };

  return (
    <>
      <h1>Add Data</h1>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter name"
      />
      <br></br>
      <br></br>
      <input
        type="text"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        placeholder="Enter address"
      />

      <br></br>
      <br></br>
      <br></br>
      <br></br>
  <button onClick={handleAdd}>{(location.state && (location.state as any).reduxIndex != null) ? 'Save' : 'Add Name'}</button>
    </>
  );
};

export default Home;
