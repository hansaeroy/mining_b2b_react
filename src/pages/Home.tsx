import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <>
      {/* Hero */}
      <section
        className='hero'
        style={{
          height: '90vh',
          background:
            'linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url("/assets/mining_equipment_hero_banner_1772537124849.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <div
          className='container'
          style={{ color: 'white', maxWidth: '800px', paddingTop: '80px' }}
        >
          <h1
            style={{
              fontSize: 'clamp(3rem, 5vw, 4.5rem)',
              marginBottom: '24px',
              animation: 'fadeInUp 1s ease',
            }}
          >
            Engineering Excellence for the World's Toughest Mines
          </h1>
          <p
            style={{ fontSize: '1.25rem', marginBottom: '40px', opacity: 0.9 }}
          >
            Premium OEM Compatible Mining Equipment Parts since 1986.
            Specializing in high-performance hydraulic and drilling components
            for Sandvik & Epiroc.
          </p>
          <Link
            to='/contact'
            className='btn btn-primary'
            style={{ padding: '1.2rem 3rem' }}
          >
            Request a Quote
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className='categories'>
        <div className='container'>
          <h2
            style={{
              fontSize: '3rem',
              textAlign: 'center',
              marginBottom: '60px',
            }}
          >
            Our Core Categories
          </h2>
          <div
            className='grid'
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
              gap: '30px',
            }}
          >
            {/* Card 1 */}
            <div
              className='card'
              style={{
                padding: '40px',
                border: '1px solid #eee',
                transition: 'transform 0.3s ease, box-shadow 0.3s',
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)';
                e.currentTarget.style.boxShadow =
                  '0 10px 40px rgba(0,0,0,0.05)';
                e.currentTarget.style.borderColor = '#800000';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = '';
                e.currentTarget.style.boxShadow = '';
                e.currentTarget.style.borderColor = '#eee';
              }}
            >
              <div
                className='img-placeholder'
                style={{
                  height: '250px',
                  backgroundColor: '#f9f9f9',
                  marginBottom: '24px',
                  background:
                    'url("/assets/mining_parts_icons_set_1772537146249.png")',
                  backgroundSize: 'contain',
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'center',
                }}
              ></div>
              <h3
                style={{
                  marginBottom: '16px',
                  fontSize: '1.5rem',
                  color: '#2F4F4F',
                }}
              >
                Hydraulic Breaker Parts
              </h3>
              <p style={{ color: '#666', marginBottom: '24px' }}>
                High-durability heads and internal components built for Sandvik
                and Epiroc models.
              </p>
              <Link
                to='/products'
                style={{
                  color: '#800000',
                  fontWeight: 700,
                  borderBottom: '2px solid transparent',
                  paddingBottom: '2px',
                  transition: 'all 0.3s',
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.borderBottomColor = '#800000')
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.borderBottomColor = 'transparent')
                }
              >
                TECHNICAL SPECS →
              </Link>
            </div>
            {/* Card 2 */}
            <div
              className='card'
              style={{
                padding: '40px',
                border: '1px solid #eee',
                transition: 'transform 0.3s ease, box-shadow 0.3s',
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)';
                e.currentTarget.style.boxShadow =
                  '0 10px 40px rgba(0,0,0,0.05)';
                e.currentTarget.style.borderColor = '#800000';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = '';
                e.currentTarget.style.boxShadow = '';
                e.currentTarget.style.borderColor = '#eee';
              }}
            >
              <div
                className='img-placeholder'
                style={{
                  height: '250px',
                  backgroundColor: '#f9f9f9',
                  marginBottom: '24px',
                }}
              ></div>
              <h3
                style={{
                  marginBottom: '16px',
                  fontSize: '1.5rem',
                  color: '#2F4F4F',
                }}
              >
                Jumbo Drill Components
              </h3>
              <p style={{ color: '#666', marginBottom: '24px' }}>
                Precision-machined drill bits and hydraulic components for
                underground mining.
              </p>
              <Link
                to='/products'
                style={{
                  color: '#800000',
                  fontWeight: 700,
                  borderBottom: '2px solid transparent',
                  paddingBottom: '2px',
                  transition: 'all 0.3s',
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.borderBottomColor = '#800000')
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.borderBottomColor = 'transparent')
                }
              >
                TECHNICAL SPECS →
              </Link>
            </div>
            {/* Card 3 */}
            <div
              className='card'
              style={{
                padding: '40px',
                border: '1px solid #eee',
                transition: 'transform 0.3s ease, box-shadow 0.3s',
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)';
                e.currentTarget.style.boxShadow =
                  '0 10px 40px rgba(0,0,0,0.05)';
                e.currentTarget.style.borderColor = '#800000';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = '';
                e.currentTarget.style.boxShadow = '';
                e.currentTarget.style.borderColor = '#eee';
              }}
            >
              <div
                className='img-placeholder'
                style={{
                  height: '250px',
                  backgroundColor: '#f9f9f9',
                  marginBottom: '24px',
                }}
              ></div>
              <h3
                style={{
                  marginBottom: '16px',
                  fontSize: '1.5rem',
                  color: '#2F4F4F',
                }}
              >
                LHD Loader Parts
              </h3>
              <p style={{ color: '#666', marginBottom: '24px' }}>
                Robust wear parts and mechanical components for heavy-duty
                earthmoving.
              </p>
              <Link
                to='/products'
                style={{
                  color: '#800000',
                  fontWeight: 700,
                  borderBottom: '2px solid transparent',
                  paddingBottom: '2px',
                  transition: 'all 0.3s',
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.borderBottomColor = '#800000')
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.borderBottomColor = 'transparent')
                }
              >
                TECHNICAL SPECS →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Control */}
      <section
        className='qc'
        style={{ backgroundColor: '#2F4F4F', color: 'white' }}
      >
        <div
          className='container'
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
            gap: '80px',
            alignItems: 'center',
          }}
        >
          <div style={{ paddingRight: '20px' }}>
            <h2 style={{ fontSize: '3rem', marginBottom: '32px' }}>
              Certified Quality Control
            </h2>
            <p
              style={{
                fontSize: '1.125rem',
                color: '#ccc',
                marginBottom: '40px',
                lineHeight: 1.8,
              }}
            >
              Each component undergoes rigorous inspection, including material
              analysis, dimensional accuracy checks, and performance stress
              tests. We are ISO 9001 certified, ensuring global standards are
              not just met, but exceeded.
            </p>
            <div style={{ display: 'flex', gap: '30px' }}>
              <div
                style={{
                  padding: '20px',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '8px',
                }}
              >
                <div
                  style={{
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    marginBottom: '8px',
                    color: '#FF8C00',
                  }}
                >
                  ISO 9001
                </div>
                <div style={{ color: '#999' }}>Certified Process</div>
              </div>
              <div
                style={{
                  padding: '20px',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '8px',
                }}
              >
                <div
                  style={{
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    marginBottom: '8px',
                    color: '#FF8C00',
                  }}
                >
                  MADE IN KOREA
                </div>
                <div style={{ color: '#999' }}>Precision Engineering</div>
              </div>
            </div>
            <div style={{ marginTop: '40px' }}>
              <Link
                to='/quality'
                className='btn btn-primary'
                style={{
                  backgroundColor: 'transparent',
                  border: '2px solid white',
                  color: 'white',
                  padding: '1rem 2rem',
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = 'white';
                  e.currentTarget.style.color = '#2F4F4F';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = 'white';
                }}
              >
                Explore Our QA Lab
              </Link>
            </div>
          </div>
          <div
            className='img-wrap'
            style={{
              height: '500px',
              background:
                'url("/assets/quality_control_lab_industrial_1772538968946.png")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              borderRadius: '12px',
              boxShadow: '0 30px 60px rgba(0,0,0,0.5)',
            }}
          ></div>
        </div>
      </section>
    </>
  );
};

export default Home;
