import { useEffect, useState } from "react";
import { getArticles } from "../services/api";
import ArticleCard from "../components/ArticleCard";

export default function Home() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    getArticles().then(res => setArticles(res.data));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-8">
        BeyondChats Articles
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.length > 0 ? (
          articles.map(a => (
            <ArticleCard key={a._id} article={a} />
          ))
        ) : (
          <p className="text-gray-500 text-center col-span-full">No articles found.</p>
        )}
      </div>
    </div>
  );
}
