
function Navbar() {
  return (
    <nav className="navbar">

      <h2 className="logo">RentNest</h2>

      <div className="nav-links">
        <a href="/">Home</a>
        <a href="/">Properties</a>
        <a href="/">About</a>
      </div>

      <button className="login-btn">
        Login
      </button>

    </nav>
  );
}

export default Navbar;
