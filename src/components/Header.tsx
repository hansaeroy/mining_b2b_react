import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const location = useLocation();

  const getLinkStyle = (path: string) => ({
    color: location.pathname === path ? '#800000' : 'inherit',
    borderBottom:
      location.pathname === path
        ? '2px solid #800000'
        : '2px solid transparent',
    paddingBottom: '4px',
    transition: 'all 0.3s',
  });

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        width: '100%',
        background: 'rgba(255,255,255,0.95)',
        borderBottom: '1px solid #eee',
        zIndex: 1000,
        backdropFilter: 'blur(5px)',
      }}
    >
      <div
        className='container'
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          height: '80px',
        }}
      >
        <Link
          to='/'
          className='logo'
          style={{ fontSize: '24px', fontWeight: 900, color: '#800000' }}
        >
          GEO-PARTS
        </Link>
        <nav style={{ display: 'flex', gap: '40px', fontWeight: 700 }}>
          <Link to='/' style={getLinkStyle('/')}>
            Home
          </Link>
          <Link to='/products' style={getLinkStyle('/products')}>
            Products
          </Link>
          <Link to='/manufacturing' style={getLinkStyle('/manufacturing')}>
            Manufacturing
          </Link>
          <Link to='/quality' style={getLinkStyle('/quality')}>
            Quality
          </Link>
          <Link to='/contact' style={getLinkStyle('/contact')}>
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
