import { Link } from 'react-router-dom';
import './Header.css';

export default function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="logo">健康知识科普</Link>
        <nav className="nav">
          <Link to="/">首页</Link>
          <Link to="/diseases">疾病库</Link>
          <Link to="/symptoms">症状自查</Link>
        </nav>
      </div>
    </header>
  );
}
