const ambilUser = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  return response.json();
};

const ambilPost = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  return response.json();
};

const ambilComents = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/comments");
  return response.json();
};

const ambilAlbum = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/albums");
  return response.json();
};

const ambilPhotos = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/photos");
  return response.json();
};

(async () => {
  try {
    const users = await ambilUser();
    console.log("=== USERS ===");
    console.log(`${users[0].id}. ${users[0].name} (${users[0].email}`);

    const posts = await ambilPost();
    console.log("=== POSTS ===");
    console.log(`${posts[2].id}. ${posts[2].title}`);

    const comments = await ambilComents();
    console.log("=== COMMENTS ===");
    console.log(`${comments[1].id}. ${comments[1].name}`);

    const albums = await ambilAlbum();
    console.log("=== ALBUMS ===");
    console.log(`${albums[3].id}. ${albums[3].title}`);

    const photos = await ambilPhotos();
    console.log("=== PHOTOS ===");
    console.log(`${photos[4].id}. ${photos[4].title}`);

  } catch (error) {
    console.error(error);
  }
})();
