const Contact = () => {
  return (
    <div
      style={{
        paddingTop: '80px',
        minHeight: '80vh',
        backgroundColor: '#f9f9f9',
      }}
    >
      <section className='container' style={{ padding: '80px 1.5rem' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
            gap: '60px',
          }}
        >
          <div>
            <h1
              style={{
                fontSize: '3.5rem',
                color: '#800000',
                marginBottom: '24px',
              }}
            >
              Get a Free Quote
            </h1>
            <p
              style={{
                fontSize: '1.1rem',
                color: '#666',
                marginBottom: '40px',
                lineHeight: 1.8,
              }}
            >
              Looking for OEM compatible parts for your mining equipment?
              Provide the part numbers or machine models, and our engineers will
              get back to you within 24 hours.
            </p>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '30px',
                marginTop: '40px',
              }}
            >
              <div>
                <strong style={{ fontSize: '1.2rem', color: '#1A1A1A' }}>
                  Global Sales Inquiry
                </strong>
                <p style={{ color: '#4A4A4A', marginTop: '8px' }}>
                  sales@geoparts.com
                </p>
              </div>
              <div>
                <strong style={{ fontSize: '1.2rem', color: '#1A1A1A' }}>
                  Technical Support
                </strong>
                <p style={{ color: '#4A4A4A', marginTop: '8px' }}>
                  tech@geoparts.com
                </p>
              </div>
              <div>
                <strong style={{ fontSize: '1.2rem', color: '#1A1A1A' }}>
                  Headquarters
                </strong>
                <p
                  style={{
                    color: '#4A4A4A',
                    marginTop: '8px',
                    lineHeight: 1.6,
                  }}
                >
                  123 Industrial Complex Blvd.,
                  <br />
                  Gyeongsang-do, South Korea
                </p>
              </div>
            </div>
          </div>

          <div
            style={{
              backgroundColor: 'white',
              padding: '40px',
              borderRadius: '12px',
              boxShadow: '0 10px 40px rgba(0,0,0,0.05)',
            }}
          >
            <h3
              style={{
                fontSize: '1.8rem',
                color: '#1A1A1A',
                marginBottom: '30px',
              }}
            >
              Inquiry Form
            </h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert('Form submitted successfully!');
              }}
            >
              <div style={{ marginBottom: '20px' }}>
                <label
                  style={{
                    display: 'block',
                    marginBottom: '8px',
                    fontWeight: 600,
                    color: '#4A4A4A',
                  }}
                >
                  Company Name *
                </label>
                <input
                  type='text'
                  style={{
                    width: '100%',
                    padding: '14px',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    fontSize: '1rem',
                  }}
                  required
                />
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '20px',
                  marginBottom: '20px',
                }}
              >
                <div>
                  <label
                    style={{
                      display: 'block',
                      marginBottom: '8px',
                      fontWeight: 600,
                      color: '#4A4A4A',
                    }}
                  >
                    Contact Person *
                  </label>
                  <input
                    type='text'
                    style={{
                      width: '100%',
                      padding: '14px',
                      border: '1px solid #ddd',
                      borderRadius: '4px',
                      fontSize: '1rem',
                    }}
                    required
                  />
                </div>
                <div>
                  <label
                    style={{
                      display: 'block',
                      marginBottom: '8px',
                      fontWeight: 600,
                      color: '#4A4A4A',
                    }}
                  >
                    Email *
                  </label>
                  <input
                    type='email'
                    style={{
                      width: '100%',
                      padding: '14px',
                      border: '1px solid #ddd',
                      borderRadius: '4px',
                      fontSize: '1rem',
                    }}
                    required
                  />
                </div>
              </div>
              <div style={{ marginBottom: '20px' }}>
                <label
                  style={{
                    display: 'block',
                    marginBottom: '8px',
                    fontWeight: 600,
                    color: '#4A4A4A',
                  }}
                >
                  Required Parts / Message *
                </label>
                <textarea
                  rows={5}
                  style={{
                    width: '100%',
                    padding: '14px',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    fontSize: '1rem',
                    resize: 'vertical',
                  }}
                  placeholder='Please specify OEM Part Numbers or Machine Models...'
                  required
                ></textarea>
              </div>
              <button
                type='submit'
                className='btn btn-primary'
                style={{ width: '100%', padding: '16px', fontSize: '1.1rem' }}
              >
                SUBMIT INQUIRY
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
