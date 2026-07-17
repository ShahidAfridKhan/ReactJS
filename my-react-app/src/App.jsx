import DeveloperBio from "./Components/DeveloperBio";
import AddDeveloper from "./Components/AddDeveloper";

function App() {


    return (
        <>
            <AddDeveloper />

            {developers.map((developer) => (
                <DeveloperBio
                    name={developer.name}
                    role={developer.role}
                    language={developer.language}
                    college={developer.college}
                    year={developer.year}
                />
            ))}
        </>
    );
}

export default App;