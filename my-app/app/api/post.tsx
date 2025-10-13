// // pages/api/posts.js
// let posts = [
//   { id: 1, title: "Post 1" },
//   { id: 2, title: "Post 2" },
// ];

// export default function handler(req, res) {
//   const { method } = req;

//   switch (method) {
//     case "GET":
//       res.status(200).json(posts);
//       break;
//     case "POST":
//       const newPost = { id: posts.length + 1, title: req.body.title };
//       posts.push(newPost);
//       res.status(201).json(newPost);
//       break;
//     default:
//       res.setHeader("Allow", ["GET", "POST"]);
//       res.status(405).end(`Method ${method} Not Allowed`);
//   }
// }
