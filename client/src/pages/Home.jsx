import { Link } from "react-router-dom";

function Home() {
  const categories = [
    "C Programming",
    "Python",
    "Java",
    "Data Structures",
    "DBMS",
    "DMDW",
    "Artificial Intelligence",
    "Machine Learning",
    "Deep Learning",
    "Prompt Engineering",
    "IoT",
    "Robotics",
  ];

  const testimonials = [
    {
      name: "Rahul Kumar",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      review:
        "Best website for Engineering books. Easy ordering and fast delivery.",
    },
    {
      name: "Priya Sharma",
      image: "https://randomuser.me/api/portraits/women/45.jpg",
      review:
        "Found every Computer Science book I needed. Highly recommended!",
    },
    {
      name: "Arjun Reddy",
      image: "https://randomuser.me/api/portraits/men/54.jpg",
      review:
        "Excellent collection of AI, ML and Programming books.",
    },
  ];

  return (
    <div
      style={{
        background: "#eef5ff",
        overflow: "hidden",
      }}
    >

      {/* HERO */}

      <section
        className="container-fluid px-0"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=1600')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "560px",
          position: "relative",
        }}
      >

        <div
          style={{
            background: "rgba(0,0,0,.60)",
            width: "100%",
            height: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >

          <div className="text-center text-white">

            <h1
              className="display-3 fw-bold"
              style={{
                textShadow: "2px 2px 10px black",
              }}
            >
              📚 Online Book Store
            </h1>

            <p
              className="lead mt-4"
              style={{
                maxWidth: "900px",
                margin: "auto",
                fontSize: "23px",
              }}
            >
              Discover Programming, AI, ML, Robotics,
              IoT, Data Science and Engineering Books
              all in one place.
            </p>

            <Link
              to="/books"
              className="btn btn-warning btn-lg mt-4 px-5"
            >
              Explore Books
            </Link>

          </div>

        </div>

      </section>

      {/* STATS */}

      <div className="container py-5">

        <div className="row text-center">

          <div className="col-md-3 mb-4">

            <div className="card shadow border-0 h-100 p-4">

              <h1>📚</h1>

              <h2 className="fw-bold text-primary">
                100+
              </h2>

              <p>Books Available</p>

            </div>

          </div>

          <div className="col-md-3 mb-4">

            <div className="card shadow border-0 h-100 p-4">

              <h1>👨‍🎓</h1>

              <h2 className="fw-bold text-success">
                1000+
              </h2>

              <p>Students</p>

            </div>

          </div>

          <div className="col-md-3 mb-4">

            <div className="card shadow border-0 h-100 p-4">

              <h1>⭐</h1>

              <h2 className="fw-bold text-warning">
                4.9
              </h2>

              <p>Customer Rating</p>

            </div>

          </div>

          <div className="col-md-3 mb-4">

            <div className="card shadow border-0 h-100 p-4">

              <h1>🚀</h1>

              <h2 className="fw-bold text-danger">
                24×7
              </h2>

              <p>Support</p>

            </div>

          </div>

        </div>

      </div>

      {/* Categories */}

      <div className="container pb-5">

        <h2 className="text-center fw-bold mb-5">

          📖 Popular Categories

        </h2>

        <div className="row">

          {categories.map((cat, index) => (

            <div
              className="col-lg-3 col-md-4 col-sm-6 mb-4"
              key={index}
            >

              <div
                className="card border-0 shadow h-100"
                style={{
                  transition: ".3s",
                  cursor: "pointer",
                }}
              >

                <div className="card-body text-center">

                  <h5>{cat}</h5>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
            {/* ================= WHY CHOOSE US ================= */}

      <section className="container py-5">

        <h2 className="text-center fw-bold mb-5">
          ⭐ Why Choose Our Book Store?
        </h2>

        <div className="row">

          <div className="col-md-4 mb-4">
            <div className="card shadow border-0 h-100 text-center p-4">
              <h1>📚</h1>
              <h4 className="mt-3">Huge Collection</h4>
              <p className="text-muted">
                Find Programming, AI, ML, Robotics, IoT and Engineering books in one place.
              </p>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card shadow border-0 h-100 text-center p-4">
              <h1>🚚</h1>
              <h4 className="mt-3">Fast Delivery</h4>
              <p className="text-muted">
                Quick and secure delivery with smooth ordering experience.
              </p>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card shadow border-0 h-100 text-center p-4">
              <h1>💯</h1>
              <h4 className="mt-3">Trusted Quality</h4>
              <p className="text-muted">
                Best books from popular authors for students and professionals.
              </p>
            </div>
          </div>

        </div>

      </section>

      {/* ================= TESTIMONIALS ================= */}

      <section className="container py-5">

        <h2 className="text-center fw-bold mb-5">
          ❤️ What Our Students Say
        </h2>

        <div className="row">

          {testimonials.map((student, index) => (

            <div className="col-md-4 mb-4" key={index}>

              <div className="card shadow border-0 h-100 text-center p-4">

                <img
                  src={student.image}
                  alt={student.name}
                  className="rounded-circle mx-auto mb-3"
                  width="90"
                  height="90"
                />

                <h5>{student.name}</h5>

                <div className="text-warning mb-2">
                  ⭐⭐⭐⭐⭐
                </div>

                <p className="text-muted">
                  "{student.review}"
                </p>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* ================= QUOTE ================= */}

      <section
        className="py-5 text-center text-white"
        style={{
          background:
            "linear-gradient(135deg,#0d6efd,#6f42c1)",
        }}
      >

        <div className="container">

          <h2 className="fw-bold">
            📖 "Books are a uniquely portable magic."
          </h2>

          <p className="mt-3 fs-5">
            Reading today builds the knowledge that shapes tomorrow.
          </p>

        </div>

      </section>

      {/* ================= CTA ================= */}

      <section className="container py-5 text-center">

        <h2 className="fw-bold">
          🚀 Ready to Start Your Learning Journey?
        </h2>

        <p className="text-muted fs-5 mt-3">
          Explore hundreds of Engineering and Computer Science books.
        </p>

        <Link
          to="/books"
          className="btn btn-primary btn-lg mt-3 px-5"
        >
          Browse Books
        </Link>

      </section>

      {/* ================= FOOTER STATS ================= */}

      <section className="container pb-5">

        <div className="row text-center">

          <div className="col-md-3 mb-4">
            <h2 className="text-primary fw-bold">15+</h2>
            <p>Book Categories</p>
          </div>

          <div className="col-md-3 mb-4">
            <h2 className="text-success fw-bold">100+</h2>
            <p>Books Available</p>
          </div>

          <div className="col-md-3 mb-4">
            <h2 className="text-danger fw-bold">500+</h2>
            <p>Happy Students</p>
          </div>

          <div className="col-md-3 mb-4">
            <h2 className="text-warning fw-bold">4.9★</h2>
            <p>Average Rating</p>
          </div>

        </div>

      </section>

    </div>
  );
}

export default Home;