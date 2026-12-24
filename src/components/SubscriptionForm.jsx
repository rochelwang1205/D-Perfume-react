import { useState } from 'react';
import background from '../images/index10.jpg';

const SubscriptionForm = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const backgroundStyle = {
    backgroundImage: `url(${background})`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center',
    backgroundSize: 'cover',
  };

  const customStyles = {
    input: {
      border: '2px solid #916000',
      borderRadius: '4px 0 0 4px',
      padding: '20px 57px 20px 16px',
      boxSizing: 'border-box',
      display: 'inline-block',
      outline: 'none',
    },
    button: {
      border: '2px solid #916000',
      backgroundColor: '#916000',
      borderLeftWidth: 0,
      borderRadius: '0 4px 4px 0',
      padding: '20px 24px',
      cursor: 'pointer',
      boxSizing: 'border-box',
      transition: 'background-color 0.3s ease',
    }
  };

  return (
    <div style={backgroundStyle} className="py-5">
      <div className="container" style={{ maxWidth: '1078px', padding: '312px 16px 112px 16px' }}>
        <div className="row justify-content-center">
          <div className="col-12 col-md-8">
            <h2 className="mb-4 fw-semibold fs-2 text-gray">
              記得<br />訂閱以獲取更多資訊！
            </h2>
            <div>
              <form onSubmit={handleSubmit} className="d-flex">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Your email address"
                  aria-label="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={customStyles.input}
                  required
                />
                <button 
                  type="submit" 
                  className="btn text-white"
                  style={customStyles.button}
                  onMouseOver={(e) => e.target.style.backgroundColor = '#714e00'}
                  onMouseOut={(e) => e.target.style.backgroundColor = '#916000'}
                >
                  Subscribe
                </button>
              </form>
              {submitted && (
                <p role="status" className="mt-3 mb-0 p-3 bg-white rounded">
                  這是練習作品，沒有連接電子報服務，所以不會送出或保存你的信箱。
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionForm;
