export default async function Usertake(){
     const data = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await data.json();
    return(
        <div>
            {""}
            <h3>This is user page</h3>
            {users.map((user:{id:number,name:string})=>{
                return(
                    <div key={user.id}>
                        <h2>{user.name}</h2>
                    </div>
                )
            })}
        </div>
    )
}