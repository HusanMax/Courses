import "./Footer.css"

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer_container">
        <div className="footer_top">
          <div className="footer_brand">
            <h2>React<span>-Intro.</span></h2>
            <p>Building modern experiences with React.</p>
          </div>

          <div className="footer_links">
            <h3>Quick Links</h3>
            <a href="/">Home</a>
            <a href="#">Contact</a>
            <a href="#">Register</a>
            <a href="#">Login</a>
          </div>

          <div className="footer_social">
            <h3>Follow Us</h3>
            <a href="#">Telegram</a>
            <a href="#">Instagram</a>
            <a href="#">GitHub</a>
          </div>
        </div>

        <div className="footer_bottom">
          <p>© 2026 React-Intro. All rights reserved.</p>
          <p>Made with <span>♥</span> using React</p>
        </div>
      </div>
    </footer>
  )
}