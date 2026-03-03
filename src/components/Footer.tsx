import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer
      style={{ backgroundColor: '#111', color: 'white', padding: '100px 0' }}
    >
      <div
        className='container'
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '40px',
        }}
      >
        <div>
          <h3
            style={{
              marginBottom: '24px',
              color: '#800000',
              fontSize: '24px',
              fontWeight: 900,
            }}
          >
            GEO-PARTS
          </h3>
          <p style={{ color: '#666' }}>
            Leading provider of high-performance aftermarket mining parts for
            global operations.
          </p>
        </div>
        <div>
          <h4 style={{ marginBottom: '24px' }}>Quick Links</h4>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              color: '#666',
            }}
          >
            <Link
              to='/products'
              style={{ transition: 'color 0.3s' }}
              onMouseOver={(e) => (e.currentTarget.style.color = 'white')}
              onMouseOut={(e) => (e.currentTarget.style.color = '#666')}
            >
              Products
            </Link>
            <Link
              to='/quality'
              style={{ transition: 'color 0.3s' }}
              onMouseOver={(e) => (e.currentTarget.style.color = 'white')}
              onMouseOut={(e) => (e.currentTarget.style.color = '#666')}
            >
              Quality Control
            </Link>
            <Link
              to='/manufacturing'
              style={{ transition: 'color 0.3s' }}
              onMouseOver={(e) => (e.currentTarget.style.color = 'white')}
              onMouseOut={(e) => (e.currentTarget.style.color = '#666')}
            >
              Manufacturing
            </Link>
            <Link
              to='/contact'
              style={{ transition: 'color 0.3s' }}
              onMouseOver={(e) => (e.currentTarget.style.color = 'white')}
              onMouseOut={(e) => (e.currentTarget.style.color = '#666')}
            >
              Contact Us
            </Link>
          </div>
        </div>
        <div>
          <h4 style={{ marginBottom: '24px' }}>Contact</h4>
          <p style={{ color: '#666', lineHeight: 2 }}>
            HQ: Gyeongsang-do, South Korea
            <br />
            Email: sales@geoparts.com
            <br />
            Phone: +82-XXX-XXXX-XXXX
          </p>
        </div>
        <div>
          <h4 style={{ marginBottom: '24px' }}>Newsletter</h4>
          <form onSubmit={(e) => e.preventDefault()}>
            <input
              type='email'
              placeholder='Email address'
              style={{
                width: '100%',
                padding: '12px',
                backgroundColor: '#222',
                border: '1px solid #333',
                color: 'white',
                marginBottom: '16px',
                borderRadius: '4px',
              }}
              required
            />
            <button
              type='submit'
              className='btn btn-primary'
              style={{ width: '100%', padding: '12px' }}
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
      <div
        className='container'
        style={{
          marginTop: '80px',
          paddingTop: '40px',
          borderTop: '1px solid #222',
          textAlign: 'center',
          color: '#444',
        }}
      >
        © 2026 GEO-PARTS Industrial. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
