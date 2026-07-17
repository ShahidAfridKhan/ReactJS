import {useState} from "react";



function AddDeveloper() {
    const [name, setName] = useState("");

    return (
        <div>
            <h1>Developer Registration</h1>

            <label>Name</label>

            <br />

            <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
    );
}

export default AddDeveloper;