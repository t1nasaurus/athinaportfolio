import Link from 'next/link';

export default function Header() {
  return (
    <header className="navbar">
      <div className="logo">MyPortfolio</div>
      <nav>
        <ul>
          <li><Link href="/home">Home</Link></li>
          <li><Link href="/about">About</Link></li>
          <li><Link href="/skills">Skills</Link></li>
          <li><Link href="/projects">Projects</Link></li>
          <li><Link href="/hobbies">Hobbies</Link></li>
          <li><Link href="/resume">Resume</Link></li>
          <li><Link href="/gallery">Gallery</Link></li>
          <li><Link href="/achievements">Achievements</Link></li> {/* ✅ Achievements first */}
          <li><Link href="/contact">Contact</Link></li> {/* ✅ Contact after Achievements */}
        </ul>
      </nav>
    </header>
  );
}
