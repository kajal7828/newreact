
function Card({ post, onDelete }) {
    return (
        <article className="post-card">

            <div className="post-image">
                <img src={post.image} alt={post.title} />

                <span className="category-badge">
                    {post.category}
                </span>
            </div>

            <div className="post-content">

                <div className="post-meta">
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                </div>

                <h3>{post.title}</h3>

                <p>{post.description}</p>

                <div className="post-footer">
                    <span className="author">
                        By {post.author}
                    </span>

                    <button
                        className="delete-btn"
                        onClick={() => onDelete(post.id)}
                        title="Delete article"
                    >
                        Delete
                    </button>
                </div>

            </div>
        </article>
    );
}

export default Card;
