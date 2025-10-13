async function makePost(){
    const res=await fetch("/api/hello",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({name:"John"})
    })
    const data=await res.json();
    return data;
}
export default async function Friends(){
    const{data}=await makePost();
    return(
        <div>
            <h1>hey friends</h1>
        </div>
    )
}