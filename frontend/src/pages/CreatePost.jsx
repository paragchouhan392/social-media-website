import React from "react";
import axios from "axios";
import { Navigate, useNavigate } from "react-router-dom";

const CreatePost = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    axios
      .post("http://localhost:3000/create-post", formData)
      .then((res) => {
        navigate("/");
      })
      .catch((err) => {
        console.log(err);
        alert("error creating post");
      });
  };

  return (
    <section className="create-post-section">
      <h1 className="create-post-title">Create Post</h1>

      <form className="create-post-form" onSubmit={handleSubmit}>
        <input
          className="create-post-file"
          type="file"
          name="image"
          accept="image/*"
        />

        <input
          className="create-post-caption"
          type="text"
          name="caption"
          placeholder="enter caption"
          required
        />

        <button className="create-post-button" type="submit">
          Submit
        </button>
      </form>
    </section>
  );
};

export default CreatePost;
