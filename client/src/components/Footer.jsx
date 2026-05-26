import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <p>健康知识科普 &copy; {new Date().getFullYear()} — 仅供参考，不构成医疗建议</p>
    </footer>
  );
}
