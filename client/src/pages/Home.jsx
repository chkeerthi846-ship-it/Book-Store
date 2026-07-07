import { Link } from "react-router-dom";

function Home() {
  return (
    <div>

      {/* Hero Banner */}
      <div
        className="text-white text-center rounded shadow"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=1600')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          padding: "120px 20px",
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(0,0,0,0.6)",
            padding: "40px",
            borderRadius: "10px",
          }}
        >
          <h1 className="display-3 fw-bold">
            📚 Welcome to Online Book Store
          </h1>

          <p className="lead mt-3">
            Discover the best Engineering, Programming,
            Artificial Intelligence, Machine Learning,
            Robotics and Computer Science Books.
          </p>

          <Link
            to="/books"
            className="btn btn-warning btn-lg mt-3"
          >
            📖 Explore Books
          </Link>
        </div>
      </div>

      {/* Statistics */}

      <div className="row text-center mt-5">

        <div className="col-md-3 mb-3">
          <div className="card shadow p-4">
            <h1>📚</h1>
            <h2>100+</h2>
            <p>Books</p>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card shadow p-4">
            <h1>👨‍🎓</h1>
            <h2>1000+</h2>
            <p>Students</p>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card shadow p-4">
            <h1>⭐</h1>
            <h2>4.9</h2>
            <p>Rating</p>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card shadow p-4">
            <h1>🚀</h1>
            <h2>24×7</h2>
            <p>Support</p>
          </div>
        </div>

      </div>

      {/* Categories */}

      <div className="mt-5">

        <h2 className="text-center mb-4">
          📖 Popular Categories
        </h2>

        <div className="row">

          {[
            "💻 C Programming",
            "🐍 Python",
            "☕ Java",
            "📊 Data Structures",
            "🗄️ DBMS",
            "📈 DMDW",
            "🤖 Artificial Intelligence",
            "🧠 Machine Learning",
            "🔥 Deep Learning",
            "💬 Prompt Engineering",
            "🌐 IoT",
            "🦾 Robotics",
          ].map((category, index) => (
            <div className="col-md-3 mb-3" key={index}>
              <div className="card shadow text-center h-100">
                <div className="card-body">
                  <h5>{category}</h5>
                </div>
              </div>
            </div>
          ))}

        </div>

      </div>

      {/* Why Choose Us */}

      <div className="mt-5">

        <h2 className="text-center mb-4">
          ⭐ Why Choose Our Book Store?
        </h2>

        <div className="row">

          <div className="col-md-4 mb-3">
            <div className="card shadow p-4 text-center h-100">
              <h1>📚</h1>

              <h4>Huge Collection</h4>

              <p>
                Programming, AI, ML, Robotics,
                IoT, DSA and Engineering Books.
              </p>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card shadow p-4 text-center h-100">
              <h1>🚀</h1>

              <h4>Fast Delivery</h4>

              <p>
                Easy ordering experience with
                secure checkout.
              </p>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card shadow p-4 text-center h-100">
              <h1>🏆</h1>

              <h4>Trusted Authors</h4>

              <p>
                Books written by world-famous
                authors and publishers.
              </p>
            </div>
          </div>

        </div>

      </div>

      {/* CTA */}

      <div className="bg-primary text-white text-center rounded p-5 mt-5 shadow">

        <h2>Ready to Start Learning?</h2>

        <p className="mt-3">
          Browse hundreds of books and improve your programming skills.
        </p>

        <Link
          to="/books"
          className="btn btn-light btn-lg"
        >
          Browse Now
        </Link>

      </div>

      {/* Footer */}

      <div className="bg-dark text-white text-center rounded mt-5 p-4">

        <h3>📚 Online Book Store</h3>

        <p>
          Your One Stop Destination for Engineering,
          Programming and AI Books.
        </p>

        <hr className="bg-light" />

        <p>
          © 2026 Online Book Store | Developed by Keerthi
        </p>

      </div>

    </div>
  );
}

export default Home;