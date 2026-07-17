function DeveloperBio(props) {
    return(
        <div>
            <h1>Developer Bio</h1>

            <p>Name:  {props.name}</p>

            <p>Role: {props.role}</p>

            <p>Favorite Programming Language: {props.language}</p>

            <p> College: {props.college}</p>

            <p>Year: {props.year}</p>
        </div>
    );
}

export default DeveloperBio;