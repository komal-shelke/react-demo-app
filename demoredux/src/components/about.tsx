import type { FunctionComponent } from "react";
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../redux/store";
import { useNavigate } from "react-router-dom";
import { removeEntry } from "../redux/slice";

interface Entry {
  name: string;
  address: string;
}

interface ApiEntry {
  No: number;
  Name: string;
  Address: string;
}

const About: FunctionComponent = () => {
  const reduxEntries = useSelector((state: RootState) => state.Data.entries);
  const [apiEntries, setApiEntries] = useState<ApiEntry[]>([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      console.error("No token found, please login");
      return;
    }

    fetch("http://localhost:9990/emps", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setApiEntries(data);
        } else {
          console.error("API response is not an array:", data);
        }
      })
      .catch((err) => console.error("Error fetching API data:", err));
  }, []);

  // Merge API data + Redux entries
  // We keep track of which combined rows are editable (redux ones). To do
  // that reliably we render API entries first, then redux entries, so their
  // combined index maps to redux index = combinedIndex - apiEntries.length
  const combinedEntries = [
    ...apiEntries.map((e) => ({ name: e.Name, address: e.Address, _fromApi: true, _apiNo: e.No })), // normalize API
    ...reduxEntries.map((r) => ({ name: r.name, address: r.address, _fromApi: false })),
  ] as Array<Entry & { _fromApi?: boolean; _apiNo?: number }>;

  // No inline editing here — Edit will navigate to Home with state so the
  // Home form can be prefilled and perform the update there.

  return (
    <>
      <h1>All Employees & Entries</h1>
      <table
        border={1}
        cellPadding={8}
        style={{ borderCollapse: "collapse", width: "80%" }}
      >
        <thead>
          <tr>
            <th>Name</th>
            <th>Address</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {combinedEntries.map((entry, index) => {
            const isApi = !!entry._fromApi;
            const reduxIndex = index - apiEntries.length; // -ve for API rows
            const apiNo = (entry as any)._apiNo as number | undefined;

            return (
              <tr key={index}>
                <td>{entry.name}</td>
                <td>{entry.address}</td>
                <td>
                  {!isApi ? (
                    <>
                      <button
                        onClick={() => {
                          // Navigate to Home ("/") and pass the redux index and
                          // current values via location.state so the Home form
                          // pre-fills and can perform an update.
                          navigate("/", {
                            state: {
                              reduxIndex,
                              name: entry.name,
                              address: entry.address || "",
                            },
                          });
                        }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => {
                          if (reduxIndex >= 0) dispatch(removeEntry(reduxIndex));
                        }}
                      >
                        Delete
                      </button>
                    </>
                  ) : (
                    // API entries: allow edit/delete via API calls
                    <>
                      <button
                        onClick={() => {
                          navigate("/", {
                            state: {
                              fromApi: true,
                              apiNo,
                              name: entry.name,
                              address: entry.address || "",
                            },
                          });
                        }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => {
                          if (!apiNo) return;
                          const token = localStorage.getItem("token");
                          if (!token) {
                            console.error("No token found, please login");
                            return;
                          }
                          // Confirm then delete from API
                          const ok = window.confirm("Delete this entry from API?");
                          if (!ok) return;
                          fetch(`http://localhost:9990/emps/${apiNo}`, {
                            method: "DELETE",
                            headers: { Authorization: `Bearer ${token}` },
                          })
                            .then((res) => {
                              if (!res.ok) throw new Error("Failed to delete API entry");
                              // remove from local apiEntries
                              setApiEntries((prev) => prev.filter((a) => a.No !== apiNo));
                            })
                            .catch((err) => console.error("Error deleting API entry:", err));
                        }}
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <br />
      <button onClick={() => navigate("/", { replace: true })}>Go to Home</button>
    </>
  );
};

export default About;
