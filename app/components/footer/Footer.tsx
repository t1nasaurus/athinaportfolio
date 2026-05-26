export default function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Athina Celestine M. Gusi. All rights reserved.</p>
      <div className="socials">
        <a href="https://github.com/" target="_blank">GitHub</a>
        <a href="https://linkedin.com/" target="_blank">LinkedIn</a>
        <a href="mailto: athina091203@gmail.com">Email</a>
      </div>
    </footer>
  );
}
