const Products = () => {
  return (
    <div style={{ paddingTop: '80px', minHeight: '80vh' }}>
      <section style={{ backgroundColor: '#f9f9f9', padding: '60px 0' }}>
        <div className='container'>
          <h1
            style={{ fontSize: '3rem', color: '#800000', marginBottom: '20px' }}
          >
            Products & Components
          </h1>
          <p style={{ fontSize: '1.25rem', color: '#666', maxWidth: '800px' }}>
            Browse our extensive catalog of OEM compatible 100% aftermarket
            parts for Sandvik and Epiroc models. All parts are engineered to
            meet or exceed original specifications.
          </p>
        </div>
      </section>

      <section className='container' style={{ padding: '80px 1.5rem' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '40px',
          }}
        >
          {/* Mock Product Items */}
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div
              key={item}
              style={{
                border: '1px solid #ebebeb',
                borderRadius: '8px',
                overflow: 'hidden',
                transition: 'all 0.3s',
                cursor: 'pointer',
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.boxShadow = '0 15px 30px rgba(0,0,0,0.1)';
                e.currentTarget.style.transform = 'translateY(-5px)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.transform = 'none';
              }}
            >
              <div
                style={{
                  height: '200px',
                  backgroundColor: '#f1f1f1',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#aaa',
                  fontSize: '0.9rem',
                }}
              >
                [Product Image Placeholder]
              </div>
              <div style={{ padding: '24px' }}>
                <div
                  style={{
                    fontSize: '0.8rem',
                    color: '#FF8C00',
                    fontWeight: 'bold',
                    marginBottom: '8px',
                  }}
                >
                  PART NO. {Math.floor(Math.random() * 100000)}
                </div>
                <h3
                  style={{
                    fontSize: '1.2rem',
                    marginBottom: '12px',
                    color: '#1A1A1A',
                  }}
                >
                  Front Head / Back Head {item}
                </h3>
                <p
                  style={{
                    color: '#666',
                    fontSize: '0.9rem',
                    marginBottom: '20px',
                    lineHeight: 1.6,
                  }}
                >
                  High impact resistance and durability even in extreme
                  environments.
                </p>
                <button
                  className='btn'
                  style={{
                    padding: '8px 16px',
                    border: '1px solid #800000',
                    color: '#800000',
                    backgroundColor: 'transparent',
                    width: '100%',
                  }}
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Products;
