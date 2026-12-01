import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Card from "./components/Card";
import Form from "./components/Form";
import postsData from "./data/posts.json";

function App() {
    const [posts, setPosts] = useState(postsData);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    const categories = ["All", ...new Set(posts.map(post => post.category))];

    const filteredPosts = posts.filter(post => {
        const matchesSearch =
            post.title.toLowerCase().includes(search.toLowerCase()) ||
            post.description.toLowerCase().includes(search.toLowerCase());

        const matchesCategory =
            category === "All" || post.category === category;

        return matchesSearch && matchesCategory;
    });

    function addPost(newPost) {
        setPosts(currentPosts => [newPost, ...currentPosts]);
    }

    function deletePost(id) {
        setPosts(currentPosts => currentPosts.filter(post => post.id !== id));
    }

    return (
        <div className="app">
            <Header />

            <main>
                <section className="hero" id="home">
                    <p className="tagline">YOUR DAILY DOSE OF INSPIRATION</p>
                    <h1>Ideas that <span>inspire.</span></h1>
                    <p>Explore technology, creativity and stories that matter.</p>
                </section>

                <section className="blog-section" id="blog">
                    <div className="section-heading">
                        <div>
                            <p className="small-heading">DISCOVER STORIES</p>
                            <h2>Latest Articles</h2>
                        </div>

                        <input
                            type="text"
                            placeholder="Search articles..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <div className="categories">
                        {categories.map(item => (
                            <button
                                key={item}
                                className={category === item ? "active" : ""}
                                onClick={() => setCategory(item)}
                            >
                                {item}
                            </button>
                        ))}
                    </div>

                    <div className="post-grid">
                        {filteredPosts.length > 0 ? (
                            filteredPosts.map(post => (
                                <Card
                                    key={post.id}
                                    post={post}
                                    onDelete={deletePost}
                                />
                            ))
                        ) : (
                            <p className="empty">No articles found.</p>
                        )}
                    </div>
                </section>

                <section className="create-section" id="create">
                    <div>
                        <p className="small-heading">SHARE YOUR THOUGHTS</p>
                        <h2>Create a New Article</h2>
                        <p>Have an idea? Publish your own story.</p>
                    </div>

                    <Form onAddPost={addPost} />
                </section>
            </main>

            <Footer />
        </div>
    );
}

export default App;
