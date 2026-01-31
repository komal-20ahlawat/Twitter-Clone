import { useState } from "react";
import { useTweets } from "../context/TweetContext";
import { useAuth } from "../context/AuthContext";

const TweetBox = () => {
  const [text, setText] = useState("");
  const { addTweet } = useTweets();
  const { user } = useAuth();

  const postTweet = () => {
    if (!text.trim()) return;

    addTweet({
      id: Date.now(),
      text,
      user,
    });

    setText("");
  };

  return (
    <div className="border-b border-gray-800 p-4">
      <textarea
        value={text}
        maxLength={280}
        onChange={(e) => setText(e.target.value)}
        placeholder="What is happening?!"
        className="w-full bg-black text-xl resize-none focus:outline-none"
      />

      <div className="flex justify-end mt-2">
        <button
          disabled={!text}
          onClick={postTweet}
          className="bg-blue-500 disabled:opacity-50 px-5 py-2 rounded-full font-bold"
        >
          Post
        </button>
      </div>
    </div>
  );
};

export default TweetBox;
