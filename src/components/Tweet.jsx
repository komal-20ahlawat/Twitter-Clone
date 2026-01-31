import { Trash2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useTweets } from "../context/TweetContext";

const Tweet = ({ tweet }) => {
  const { user } = useAuth();
  const { deleteTweet } = useTweets();

  const isOwner = user?.username === tweet.user.username;

  return (
    <div className="border-b border-gray-800 p-4 hover:bg-gray-950 transition">
      <div className="flex gap-3">
        <img
          src={tweet.user.avatar}
          alt="avatar"
          className="w-10 h-10 rounded-full"
        />

        <div className="flex-1">
          <div className="flex justify-between items-center">
            <p className="font-bold">
              {tweet.user.name}{" "}
              <span className="text-gray-500">{tweet.user.username}</span>
            </p>

            {isOwner && (
              <button
                onClick={() => deleteTweet(tweet.id)}
                className="text-gray-500 hover:text-red-500"
                title="Delete"
              >
                <Trash2 size={18} />
              </button>
            )}
          </div>

          <p className="mt-1">{tweet.text}</p>
        </div>
      </div>
    </div>
  );
};

export default Tweet;
