import { createContext, useReducer } from "react";

export const PostList = createContext({
  postList: [],
  addPost: () => {},
  deletePost: () => {},
});

const PostListReducer = (currentPost, action) => {
  let newPostList = currentPost;
  if (action.type === "DELETE_POST") {
    newPostList = currentPost.filter(
      (post) => post.id !== action.payload.postId
    );
  } else if (action.type === "ADD_POST") {
    newPostList = [action.payload, ...currentPost];
  }
  return newPostList;
};

const PostListProvider = ({ children }) => {
  const [postList, dispatchPostList] = useReducer(
    PostListReducer,
    DEFAULT_POST_LIST
  );

  const addPost = (userId, title, body, reactions, tags) => {
    // console.log(`${userId} ${title} ${body} ${reactions} ${tags}`);
    dispatchPostList({
      type: "ADD_POST",
      payload: {
        id: Date.now(),
        id: userId,
        title: title,
        body: body,
        reactions: reactions,
        userId: "user-9",
        tags: tags,
      },
    });
  };
  const deletePost = (postId) => {
    dispatchPostList({
      type: "DELETE_POST",
      payload: {
        postId: postId,
      },
    });
  };

  return (
    <PostList.Provider value={{ postList, addPost, deletePost }}>
      {children}
    </PostList.Provider>
  );
};

const DEFAULT_POST_LIST = [
  {
    id: "1",
    title: "GO TO MUMBAI",
    body: "Hi , Friends I am GOing to mumbai for my  vacations. Hope to enjoy a lot ",
    reactions: 2,
    userId: "user-9",
    tags: ["vacations", "enjoying", "mumbai"],
  },
  {
    id: "2",
    title: "Pass Ho gye bhai",
    body: "Hi ,  4 sal ke masti ke baad  bhi ho gye hai pass . hard to believe.",
    reactions: 15,
    userId: "user-2",
    tags: ["Graducating", "Unbelivable", "gradtitude"],
  },
];
export default PostListProvider;
