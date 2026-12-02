import { Link } from 'react-router-dom';

function Logo() {
  return (
    <Link
      to="/"
      className="dejo-logo"
      aria-label="Dejo Home"
    >
      <span className="logo-english">Dejo</span>
    </Link>
  );
}

export default Logo;