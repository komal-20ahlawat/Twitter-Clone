import Sidebar from "../components/Sidebar";
import TweetBox from "../components/TweetBox";
import Tweet from "../components/Tweet";
import { useTweets } from "../context/TweetContext";

const Home = () => {
  const { tweets } = useTweets();

  return (
    <div className="flex max-w-7xl mx-auto">
      <Sidebar />

      <main className="flex-1 border-x border-gray-800 max-w-xl">
        <div className="sticky top-0 bg-black z-10 border-b border-gray-800 p-4 font-bold text-xl">
          Home
        </div>

        <TweetBox />

        {tweets.map((tweet) => (
          <Tweet key={tweet.id} tweet={tweet} />
        ))}
      </main>

      <aside className="w-64 p-4 hidden lg:block">
        <h2 className="font-bold text-xl mb-4">Trends</h2>
        <p className="text-gray-500">#ReactJS</p>
        <p className="text-gray-500">#XClone</p>
        <p className="text-gray-500">#Frontend</p>
      </aside>
    </div>
  );
};

export default Home;
