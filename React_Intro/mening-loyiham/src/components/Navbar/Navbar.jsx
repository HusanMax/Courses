import "./Navbar.css"

function Navbar() {
  let logo = "React-Intro"

  return (
    <div className="container">
      <nav className="navbar_head">
        <a href="/" className="logo">{logo}</a>

        <ul className="navbar_head-menu">
          <li>Home</li>
          <li>Contact</li>
          <li>Register</li>
          <li>Login</li>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar