import Header from './components/Header.jsx';
import './App.css';
import { useState, useEffect } from 'react'; 
import NewsCard from './components/Newscard.jsx';
function App(){
    const [articles, setArticles] = useState([]);
    

   const NEWS_API_KEY = '50a77e3762344bd088b27d165026a786';
  const API_URL = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${NEWS_API_KEY}`;


    
    // CRUD: CREATE (POST)
    const handleAddArticle = () => {
        const newArticle = {
            title: `Manually added Article ${articles.length + 1}`,
            description: 'A custom, locally added article.',
            url: `local-url-${Date.now()}`,
            source: { name: 'Local Hub' }
        };
        setArticles([newArticle, ...articles]); 
    };

    // CRUD: DELETE
    const handleDeleteArticle = (urlToDelete) => {
        setArticles(articles.filter(article => article.url !== urlToDelete));
    };

    // CRUD: UPDATE (PUT/PATCH)
    const handleUpdateArticle = (urlToUpdate) => {
        setArticles(articles.map(article => {
            if (article.url === urlToUpdate) {
                return {
                    ...article,
                    title: "[UPDATED] " + article.title
                };
            }
            return article;
        }));
    };

    // CRUD: READ (GET)
    useEffect(()=> {
        const fetchNews = async () => {
            try {
                const response = await fetch(API_URL);
                const data = await response.json();
                setArticles(data.articles);
            } catch(error) {
                console.error("Error fetching news", error);
            }
        };
        fetchNews();
    }, []);
    
    return(
        <div className="app-container"> 
           
            <div className="app-header"> 
                <Header/> 
            </div>
            <h2 className="article-count">Found {articles.length} articles</h2>
          
            <button onClick={handleAddArticle} className="post-button">
                Simulate Add News (POST)
            </button>
            <div className="news-feed">
                {articles.map((article, index) => (
                    <NewsCard 
                        key={article.url || index}
                        article={article}
                        onDelete={handleDeleteArticle} 
                        onUpdate={handleUpdateArticle}
                    />
                ))}
            </div>
        </div>
    )
}

export default App;