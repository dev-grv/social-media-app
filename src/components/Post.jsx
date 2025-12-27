import React, { useContext } from "react";
import { MdDelete } from "react-icons/md";
import { PostList } from "../store/post-list-store";
function Post({ post }) {
  const { deletePost } = useContext(PostList);
  return (
    <>
      <div className="card post-card" style={{ width: "18rem" }}>
        <div className="card-body">
          <h5 className="card-title">
            {post.title}
            <span
              className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
              onClick={() => deletePost(post.id)}
              style={{ cursor: "pointer" }}
            >
              <MdDelete />
            </span>
          </h5>
          <p className="card-text">{post.body}</p>
          {post.tags.map((tags) => {
            return (
              <span className="badge text-bg-primary hastag" key={tags}>
                {tags}
              </span>
            );
          })}
          <div className="alert alert-success alerts" role="alert">
            This post has been reacted by : {post.reactions} people
          </div>
        </div>
      </div>
    </>
  );
}

export default Post;
