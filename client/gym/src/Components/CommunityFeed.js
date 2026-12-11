import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import {
  getPosts,
  likePost,
  dislikePost,
  addComment,
} from "../Features/SocialSlice";
import { Table, Button, Input } from "reactstrap";
import { FaThumbsUp, FaThumbsDown, FaRegComment } from "react-icons/fa";

const CommunityFeed = () => {
  const posts = useSelector((state) => state.posts?.posts || []);
  const user = useSelector((state) => state.members?.user);
  const memberToken = useSelector((state) => state.members?.memberToken);

  const dispatch = useDispatch();

  const [commentMessages, setCommentMessages] = useState({});

  useEffect(() => {
    dispatch(getPosts());
  }, [dispatch]);

  // Like Post
  const handleLike = (postId) => {
    dispatch(
      likePost({
        postId: postId,
        token: memberToken,
      }),
    );
  };

  // Dislike Post
  const handleDislike = (postId) => {
    dispatch(
      dislikePost({
        postId: postId,
        token: memberToken,
      }),
    );
  };

  // Add Comment
  const handleComment = async (postId) => {
    const commentMsg = commentMessages[postId] || "";

    if (!commentMsg.trim() || !user?._id || !user?.email) {
      return;
    }

    try {
      await dispatch(
        addComment({
          postId: postId,
          userId: user._id,
          email: user.email,
          commentMsg: commentMsg,
        }),
      ).unwrap();

      setCommentMessages((previous) => ({
        ...previous,
        [postId]: "",
      }));
    } catch (error) {
      console.log("Comment Error:", error);
    }
  };

  return (
    <div className="postsContainer">
      <Table className="table table-striped">
        <thead>
          <tr>
            <th>Email</th>
            <th>Post</th>
          </tr>
        </thead>

        <tbody>
          {posts.map((post) => {
            const liked = post.likes?.users?.includes(user?._id);
            const disliked = post.dislikes?.users?.includes(user?._id);

            return (
              <tr key={post._id}>
                <td>{post.email}</td>

                <td>
                  <p>{post.createdAt}</p>

                  <p>{post.postMsg}</p>

                  {/* Like and Dislike */}
                  <div className="post-actions">
                    <Button
                      color={liked ? "success" : "secondary"}
                      size="sm"
                      onClick={() => handleLike(post._id)}
                      disabled={!user?._id || !memberToken}
                    >
                      <FaThumbsUp /> ({post.likes?.count || 0})
                    </Button>{" "}
                    <Button
                      color={disliked ? "danger" : "secondary"}
                      size="sm"
                      onClick={() => handleDislike(post._id)}
                      disabled={!user?._id || !memberToken}
                    >
                      <FaThumbsDown /> ({post.dislikes?.count || 0})
                    </Button>
                  </div>

                  {/* Comments */}
                  <div className="post-comments">
                    <p>
                      <FaRegComment /> Comments ({post.comments?.length || 0})
                    </p>

                    {post.comments?.map((comment, index) => (
                      <div key={index}>
                        <strong>{comment.email}</strong>
                        <p>{comment.commentMsg}</p>
                      </div>
                    ))}

                    <Input
                      type="text"
                      placeholder="Write a comment..."
                      value={commentMessages[post._id] || ""}
                      onChange={(e) =>
                        setCommentMessages((previous) => ({
                          ...previous,
                          [post._id]: e.target.value,
                        }))
                      }
                    />

                    <Button
                      color="primary"
                      size="sm"
                      className="mt-2"
                      onClick={() => handleComment(post._id)}
                      disabled={!user?._id}
                    >
                      Comment
                    </Button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </Table>
    </div>
  );
};

export default CommunityFeed;
