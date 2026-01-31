import { createContext, useContext, useState } from "react";

const TweetContext = createContext();

export const TweetProvider = ({ children }) => {
  const [tweets, setTweets] = useState([]);

  const addTweet = (tweet) => {
    setTweets((prev) => [tweet, ...prev]);
  };

  const deleteTweet = (id) => {
    setTweets((prev) => prev.filter((tweet) => tweet.id !== id));
  };

  return (
    <TweetContext.Provider value={{ tweets, addTweet, deleteTweet }}>
      {children}
    </TweetContext.Provider>
  );
};

export const useTweets = () => useContext(TweetContext);
