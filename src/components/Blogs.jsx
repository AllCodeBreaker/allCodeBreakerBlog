import "./blogs.css";
import Post from "./Post";

const Blogs = () => {
  return (
    <>
      <section>
        <h2 id="blogs">Blogs</h2>
        <div className="flex-blog">
          <Post />
        </div>
      </section>
    </>
  );
};

export default Blogs;
