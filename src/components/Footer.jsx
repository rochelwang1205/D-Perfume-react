import { Link } from 'react-router-dom';
import logo from '../assets/dPerfume-white.png';

const Footer = () => {
  const footerStyle = {
    backgroundColor: '#916019',
    color: '#fff'
  };

  const linkStyle = {
    color: '#fff',
    textDecoration: 'none'
  };

  return (
    <footer style={footerStyle}>
      <div 
        className="container d-flex justify-content-between align-items-center py-3"
        style={{ maxWidth: '1078px' }}
      >
        <div className="d-flex align-items-center">
          <Link to="/" className="me-4">
            <img 
              src={logo} 
              alt="D'Perfume logo"
              height="30"
            />
          </Link>
          <p className="mb-0">© 2020. All Rights Reserved.</p>
        </div>
        
        <ul className="list-unstyled d-none d-md-flex mb-0">
          <li className="me-4">
            <Link to="/product" style={linkStyle}>
              Product
            </Link>
          </li>
          <li className="me-4">
            <Link to="/blog" style={linkStyle}>
              Blog
            </Link>
          </li>
          <li>
            <Link to="/contact" style={linkStyle}>
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
