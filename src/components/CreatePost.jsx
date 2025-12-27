import React, { useContext, useRef } from "react";
import { PostList } from "../store/post-list-store";

function CreatePost() {
  const { addPost } = useContext(PostList);

  const userIdElement = useRef();
  const PostTitleElement = useRef();
  const postBodyElement = useRef();
  const postReactionsElement = useRef();
  const postTagsElement = useRef();

  const handleSubmit = (event) => {
    event.preventDefault();
    const userId = userIdElement.current.value;
    const title = PostTitleElement.current.value;
    const body = postBodyElement.current.value;
    const reactions = postReactionsElement.current.value;
    const tags = postTagsElement.current.value.split(" ");
    addPost(userId, title, body, reactions, tags);

    userIdElement.current.value = "";
    PostTitleElement.current.value = "";
    postBodyElement.current.value = "";
    postReactionsElement.current.value = "";
    postTagsElement.current.value = "";
  };
  return (
    <>
      <form className="create-post" onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="userId" className="form-label">
            Enter your User-id here
          </label>
          <input
            type="text"
            className="form-control"
            id="userId"
            placeholder="Your user-id..."
            ref={userIdElement}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="title" className="form-label">
            Post Title
          </label>
          <input
            type="text"
            className="form-control"
            id="title"
            placeholder="How are you feeling today..."
            ref={PostTitleElement}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="body" className="form-label">
            Post Content
          </label>
          <textarea
            type="text"
            rows={4}
            className="form-control"
            id="body"
            placeholder="Tell us more about yourself..."
            ref={postBodyElement}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="reactions" className="form-label">
            Post Reactions
          </label>
          <input
            type="text"
            className="form-control"
            id="reactions"
            placeholder="How many people reacted to this post..."
            ref={postReactionsElement}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="tags" className="form-label">
            Enter your hastags here
          </label>
          <input
            type="text"
            className="form-control"
            id="tags"
            placeholder="Please Enter tags using space to this post..."
            ref={postTagsElement}
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </>
  );
}

export default CreatePost;
