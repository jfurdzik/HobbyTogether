import React, { useState } from "react";

const PostForm = ({ refresh, loadPosts }) => {
  const [postText, setPostText] = useState("");
  const [postMessage, setPostMessage] = useState("");
  const [image, setImage] = useState(null);
  const [imageURL, setImageURL] = useState("");

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImage(file);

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
    } catch (error) {
      console.error("Image upload failed:", error);
    }
  };

  const submitHandler = (event) => {
    event.preventDefault();

    if (!postText.trim() && !image) {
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
        content: postText,
        imageURL: imageURL,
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
            rows="10"
            cols="70"
            value={postText}
            onChange={(e) => setPostText(e.target.value)}
          ></textarea>
        </label>
        <br />
        <input type="file" accept="image/*" onChange={handleImageUpload} />
        {image && <p>Uploading: {image.name}</p>}
        <br />
        <input type="submit" value="Submit" />
        <br />
        {postMessage && <p className="temporary-message">{postMessage}</p>}
      </form>
    </div>
  );
};

export default PostForm;
