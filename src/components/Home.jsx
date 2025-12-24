function Home() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <>
      <div className="hero fade-in">
        <h1>Book Your Train Tickets Easily</h1>
        <p>Fast • Secure • Comfortable</p>

        {user ? (
          <h3 className="welcome">Welcome, {user.name} 👋</h3>
        ) : (
          <p className="login-text">Login to book your journey</p>
        )}
      </div>

      <div className="search-card slide-up">
        <input type="text" placeholder="From Station" />
        <input type="text" placeholder="To Station" />
        <input type="date" />
        <button className="pulse-btn">Search Trains</button>
      </div>

      <div className="features">
        <div className="feature-card hover-float">
          🚄
          <h3>Fast Booking</h3>
          <p>Book tickets in just a few clicks.</p>
        </div>

        <div className="feature-card hover-float">
          🔐
          <h3>Secure Payment</h3>
          <p>Your personal data is fully protected.</p>
        </div>

        <div className="feature-card hover-float">
          📍
          <h3>Live Train Status</h3>
          <p>Check real-time train information.</p>
        </div>
      </div>
    </>
  );
}

export default Home;
