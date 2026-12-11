import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { savePost } from "../Features/SocialSlice";
import { Button, Input } from "reactstrap";

const CreatePost = () => {
  const [postMsg, setpostMsg] = useState("");
  const [message, setMessage] = useState("");

  const dispatch = useDispatch();

  const email = useSelector((state) => state.members.user.email);

  const handlePost = async () => {
    if (!postMsg.trim()) {
      setMessage("Please write something first!");
      return;
    }

    try {
      const postData = {
        postMsg: postMsg,
        email: email,
      };

      await dispatch(savePost(postData)).unwrap();

      setpostMsg("");
      setMessage("Post saved successfully");
    } catch (error) {
      setMessage("Failed to save post. Please try again.");
    }
  };

  return (
    <div className="create-post">
      <h3>Share Your Fitness Journey</h3>

      <Input
        type="textarea"
        value={postMsg}
        onChange={(e) => setpostMsg(e.target.value)}
        placeholder="Write your post..."
      />

      <Button onClick={handlePost}>Post</Button>

      {message && (
        <p style={{ marginTop: "15px", fontWeight: "bold" }}>{message}</p>
      )}
    </div>
  );
};

export default CreatePost;
