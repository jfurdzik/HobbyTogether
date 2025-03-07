import React, { useState } from "react";
import guidestyles from "./styleguide.module.css";


const PostForm = ({ loadPosts }) => {
  const [postText, setPostText] = useState("");
  const [postMessage, setPostMessage] = useState("");
  const [image, setImage] = useState(null);
  const [imageURL, setImageURL] = useState("");
  const [uploading, setUploading] = useState(false);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImage(file);
    setUploading(true); // Show the uploading message

    const formData = new FormData();
    formData.append("image", file);

    try {
      const response = await fetch(`${process.env.REACT_APP_API_PATH}/upload-image`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("token")}`,
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Upload failed with status ${response.status}`);
      }

      const data = await response.json();
      setImageURL(data.imageURL);
      setUploading(false); // Hide the uploading message when done
    } catch (error) {
      console.error("Image upload failed:", error);
      setUploading(false);
    }
  };

  const submitHandler = (event) => {
    event.preventDefault();

    // Prevent empty posts
    if (!postText.trim() && !imageURL) {
      setPostMessage("Nothing Submitted");
      setTimeout(() => setPostMessage(""), 1000);
      return;
    }

    fetch(`${process.env.REACT_APP_API_PATH}/posts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${sessionStorage.getItem("token")}`,
      },
      body: JSON.stringify({
        authorID: sessionStorage.getItem("user"),
        content: postText.trim(), // Ensure empty spaces are ignored
        imageURL: imageURL || null, // Don't send empty imageURL
      }),
    })
      .then((res) => res.json())
      .then(
        () => {
          loadPosts();
          setPostText("");
          setImage(null);
          setImageURL("");
          setPostMessage("Post Added!");
          setTimeout(() => setPostMessage(""), 1000);
        },
        () => {
          alert("Error posting!");
        }
      );
  };

  return (
    <div>
      <form onSubmit={submitHandler}>
        <label>
          Post Something!
          <br />
          <textarea
            rows="4"
            cols="50"
            value={postText}
            onChange={(e) => setPostText(e.target.value)}
            placeholder="Write your post here..."
          ></textarea>
        </label>
        <br />
        <input type="file" accept="image/*" onChange={handleImageUpload} />
        {uploading && <p style={{ color: "goldenrod", fontWeight: "bold" }}>Uploading: {image?.name}</p>}
        <br />
        <button type="submit" disabled={uploading}>Submit</button>
        <br />
        {postMessage && <p className="temporary-message">{postMessage}</p>}
      </form>
    </div>
  );
};

export default PostForm;
