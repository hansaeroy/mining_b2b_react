const Quality = () => {
  return (
    <div style={{ paddingTop: '80px', minHeight: '80vh' }}>
      <section
        style={{
          padding: '100px 0',
          background:
            'linear-gradient(rgba(255,255,255,0.9), rgba(255,255,255,0.9)), url("/assets/quality_control_lab_industrial_1772538968946.png")',
          backgroundSize: 'cover',
          backgroundAttachment: 'fixed',
        }}
      >
        <div className='container' style={{ textAlign: 'center' }}>
          <h1
            style={{
              fontSize: '3.5rem',
              color: '#800000',
              marginBottom: '24px',
            }}
          >
            Uncompromising Quality Control
          </h1>
          <p
            style={{
              fontSize: '1.25rem',
              color: '#4A4A4A',
              maxWidth: '800px',
              margin: '0 auto',
            }}
          >
            Zero defect policy. Because in the mining industry, equipment
            failure is not an option.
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
          <div
            style={{
              padding: '40px',
              backgroundColor: '#f9f9f9',
              borderRadius: '8px',
              borderTop: '4px solid #800000',
            }}
          >
            <h3
              style={{
                fontSize: '1.5rem',
                marginBottom: '16px',
                color: '#1A1A1A',
              }}
            >
              1. Material Analysis
            </h3>
            <p style={{ color: '#666', lineHeight: 1.6 }}>
              Using modern spectrometer technologies, we verify the chemical
              composition of raw steel before manufacturing begins.
            </p>
          </div>
          <div
            style={{
              padding: '40px',
              backgroundColor: '#f9f9f9',
              borderRadius: '8px',
              borderTop: '4px solid #FF8C00',
            }}
          >
            <h3
              style={{
                fontSize: '1.5rem',
                marginBottom: '16px',
                color: '#1A1A1A',
              }}
            >
              2. Dimensional Checking
            </h3>
            <p style={{ color: '#666', lineHeight: 1.6 }}>
              3D Coordinate Measuring Machines (CMM) ensure every part meets the
              OEM dimensional blueprint within microns.
            </p>
          </div>
          <div
            style={{
              padding: '40px',
              backgroundColor: '#f9f9f9',
              borderRadius: '8px',
              borderTop: '4px solid #2F4F4F',
            }}
          >
            <h3
              style={{
                fontSize: '1.5rem',
                marginBottom: '16px',
                color: '#1A1A1A',
              }}
            >
              3. Non-Destructive Testing
            </h3>
            <p style={{ color: '#666', lineHeight: 1.6 }}>
              Magnetic particle and ultrasonic inspections are conducted to
              detect internal flaws after heat treatment.
            </p>
          </div>
        </div>
      </section>

      <section
        style={{
          backgroundColor: '#2F4F4F',
          color: 'white',
          padding: '80px 0',
        }}
      >
        <div className='container' style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '30px' }}>
            ISO 9001:2015 Certified Facility
          </h2>
          <p
            style={{
              fontSize: '1.1rem',
              maxWidth: '700px',
              margin: '0 auto',
              color: '#ccc',
            }}
          >
            Our entire process, from raw material sourcing to final dispatch, is
            governed by a strict QMS (Quality Management System) adhering to
            global standards.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Quality;
