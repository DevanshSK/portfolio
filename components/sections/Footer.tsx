const Footer = () => {
  return (
    <footer className="c-space bg-black-100 pt-3 pb-3 border-t border-white/10 flex justify-between items-center flex-wrap gap-5">
      <p className="text-white-600">© 2024 Devansh Singh Kushwah. All rights reserved.</p>

      <div className="flex gap-3">
        <div className="social-icon">
          <img src="/assets/github.svg" alt="github" className="w-1/2 h-1/2" />
        </div>
        <div className="social-icon">
          <img src="/assets/twitter.svg" alt="twitter" className="w-1/2 h-1/2" />
        </div>
        <div className="social-icon">
          <img src="/assets/instagram.svg" alt="instagram" className="w-1/2 h-1/2" />
        </div>
      </div>

    </footer>
  );
};

export default Footer;