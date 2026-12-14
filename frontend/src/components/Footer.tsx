import BrandMark from './BrandMark';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <button className="brand footer-brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <BrandMark />
          <span>jobstack</span>
        </button>
        <span className="footer-note">A better kind of work starts here.</span>
        <span className="copyright">© 2025 Jobstack. Made for what’s next.</span>
      </div>
    </footer>
  );
}

export default Footer;
