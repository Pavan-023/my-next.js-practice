
type PageProps = {
  params: { userid: string };
};

async function getUserData(userid: string) {
  try {
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userid}`);
    if (!res.ok) {
      return null;
    }
    return res.json();
  } catch (err) {
    return null; 
  }
}

export default async function UserPage({ params }: PageProps) {
  const { userid } = params;
  const user = await getUserData(userid);

  if (!user) {
    return <p>User not found or API failed.</p>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>User ID: {userid}</h1>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      <p>City: {user.address.city}</p>
    </div>
  );
}
