type Post = {
  id: number;
  title: string;
  body: string;
};

type BlogProps = {
  posts: Post[];
};
export async function getStaticProps() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = await response.json();

  return {
    props: { posts },
  };
}

export default function Blog({ posts }: BlogProps) {
  return (
    <>
      <h1>Blog Page</h1>
      <ul>
        {posts.slice(0, 5).map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </>
  );
}
