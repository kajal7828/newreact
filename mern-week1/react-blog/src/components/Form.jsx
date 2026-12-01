import { useState } from "react";
import Button from "./Button";

function Form({ onAddPost }) {

    const [title, setTitle] = useState("");
    const [category, setCategory] = useState("Technology");
    const [description, setDescription] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        if (!title.trim() || !description.trim()) {
            return;
        }

        const newPost = {
            id: Date.now(),
            title: title.trim(),
            category,
            description: description.trim(),
            author: "Kajal",
            date: new Date().toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric"
            }),
            readTime: "3 min read",
            image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800"
        };

        onAddPost(newPost);

        setTitle("");
        setCategory("Technology");
        setDescription("");
    }

    return (
        <form className="create-form" onSubmit={handleSubmit}>

            <div className="form-group">
                <label htmlFor="article-title">Article Title</label>
                <input
                    id="article-title"
                    type="text"
                    placeholder="Enter article title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="article-category">Category</label>
                <select
                    id="article-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <option>Technology</option>
                    <option>Programming</option>
                    <option>Development</option>
                    <option>Creativity</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="article-description">Description</label>
                <textarea
                    id="article-description"
                    placeholder="Write your article description..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows="4"
                    required
                />
            </div>

            <Button type="submit">
                Publish Article →
            </Button>

        </form>
    );
}

export default Form;
