export interface User {
  id: string;
  name: string;
  avatar: string;
  caretaker: string;
  source: string;
}

export interface Post {
  id: string;
  image: string;
  title: string;
  description: string;
  caretaker: string;
  source: string;
  friend: boolean;
}

export interface Featured {
  id: string;
  image: string;
  title: string;
  description: string;
  caretaker: string;
  source: string;  
  friend: boolean;
}

export interface Data {
  users: User[];
  posts: Post[];
  featured: Featured[];
}

const data = {
  users: [
    {
      id: "user-1",
      name: "Gipsy",
      avatar: require(
        "./assets/gipsy-pfp.jpeg"),
      caretaker: "Manja Vitolic",
      source: require("./assets/gipsy-pfp.jpeg"),
    },
    // {
    //   id: "user-2",
    //   name: "Miao",
    //   avatar:
    //     "./assets/miao-pfp.jpeg",
    //   caretaker: "Alvan Nee",
    //   source: "./assets/miao-pfp.jpeg",
    // },
    // {
    //   id: "user-3",
    //   name: "Nala",
    //   avatar:
    //     "./assets/nala-pfp.jpeg",
    //   caretaker: "Hang Niu",
    //   source: "./assets/nala-pfp.jpeg",
    // },
    // {
    //   id: "user-4",
    //   name: "Fluffy",
    //   avatar:
    //     "./assets/fluffy-pfp.jpeg",
    //   caretaker: "Nick Fewings",
    //   source: "./assets/fluffy-pfp.jpeg",
    // },
    // {
    //   id: "user-5",
    //   name: "Mewo",
    //   avatar:
    //     "./assets/mewo-pfp.jpeg",
    //   caretaker: "Jamel Hopkins",
    //   source: "./assets/mewo-pfp.jpeg",
    // },
  ],
  posts: [
    {
      id: "post-1",
      image: require(
        "./assets/post-1.jpeg"),
      title: "Fuzzy Kitten",
      description:
        "Curious kitten",
      caretaker: "Daniel Park",
      source: require("./assets/post-1.jpeg"),
      friend: true,
    },
    // {
    //   id: "post-2",
    //   image:
    //     "./assets/post-2.jpeg",
    //   title: "On the scratching post",
    //   description: "Anya getting active.",
    //   caretaker: "Willian Justen de Vasconcellos",
    //   source: "./assets/post-2.jpeg",
    //   friend: false,
    // },
    // {
    //   id: "post-3",
    //   image:
    //     "./assets/post-3.jpeg",
    //   title: "Sharply Dressed",
    //   description:
    //     "Spiffy!",
    //   caretaker: "River Kao",
    //   source: "./assets/post-3.jpeg",
    //   friend: false,
    // },
    // {
    //   id: "post-4",
    //   image:
    //     "./assets/post-4.jpeg",
    //   title: "Lavish Cat",
    //   description:
    //     "Admire the jawline on this striped specimen!",
    //   caretaker: "Paul Hanaoka",
    //   source: "./assets/post-4.jpeg",
    //   friend: false,
    // },
    // {
    //   id: "post-5",
    //   image:
    //     "./assets/post-5.jpeg",
    //   title: "Cat from Chengdu",
    //   description:
    //     "No fence can hold em back!",
    //   caretaker: "Chunli Ju",
    //   source: "./assets/post-5.jpeg",
    //   friend: true,
    // },
    // {
    //   id: "post-6",
    //   image:
    //     "./assets/post-6.jpeg",
    //   title: "Small pats",
    //   description:
    //     "small pat for a small cat!",
    //   caretaker: "Jamie Street",
    //   source: "./assets/post-6.jpeg",
    //   friend: false,
    // },
  ],
  featured: [
    {
      id: "feat-1",
      image: require(
        "./assets/feat-1.jpeg"),
      title: "Dynamic Duo",
      description:
        "Double the trouble!",
      caretaker: "Jamel Hopkins",
      source: require("./assets/feat-1.jpeg"),
    },
  ],
};

export default data;
