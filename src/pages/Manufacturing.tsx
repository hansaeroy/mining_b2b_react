const Manufacturing = () => {
  return (
    <div style={{ paddingTop: '80px', minHeight: '80vh' }}>
      <section
        style={{
          backgroundColor: '#2F4F4F',
          color: 'white',
          padding: '100px 0',
        }}
      >
        <div className='container' style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '3.5rem', marginBottom: '24px' }}>
            Advanced Manufacturing Capabilities
          </h1>
          <p
            style={{
              fontSize: '1.25rem',
              maxWidth: '800px',
              margin: '0 auto',
              opacity: 0.9,
            }}
          >
            State-of-the-art facilities located in Korea delivering
            precision-engineered parts for global mining operations.
          </p>
        </div>
      </section>

      <section
        className='container'
        style={{
          padding: '80px 1.5rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
          gap: '60px',
          alignItems: 'center',
        }}
      >
        <div>
          <h2
            style={{
              fontSize: '2.5rem',
              color: '#800000',
              marginBottom: '24px',
            }}
          >
            Precision Machining
          </h2>
          <p
            style={{
              fontSize: '1.1rem',
              color: '#4A4A4A',
              marginBottom: '20px',
              lineHeight: 1.8,
            }}
          >
            Our 5-axis CNC machining centers enable complex geometries with
            tight tolerances necessary for heavy-duty hydraulic breakers and
            drills.
          </p>
          <ul
            style={{
              paddingLeft: '20px',
              fontSize: '1.1rem',
              color: '#4A4A4A',
              lineHeight: 2,
            }}
          >
            <li>Tolerance down to 0.005mm</li>
            <li>Heat treatment optimization</li>
            <li>In-house surface grinding</li>
            <li>Automated continuous processing</li>
          </ul>
        </div>
        <div
          style={{
            height: '400px',
            background:
              'url("/assets/manufacturing_facility_placeholder.png") center/cover no-repeat #eee',
            borderRadius: '12px',
          }}
        >
          {/* Placeholder for actual facility image */}
        </div>
      </section>

      <section
        className='container'
        style={{
          padding: '80px 1.5rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
          gap: '60px',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            height: '400px',
            background:
              'url("/assets/heat_treatment_placeholder.png") center/cover no-repeat #eee',
            borderRadius: '12px',
            order: -1,
          }}
        >
          {/* Placeholder for actual facility image */}
        </div>
        <div>
          <h2
            style={{
              fontSize: '2.5rem',
              color: '#800000',
              marginBottom: '24px',
            }}
          >
            Specialized Heat Treatment
          </h2>
          <p
            style={{
              fontSize: '1.1rem',
              color: '#4A4A4A',
              marginBottom: '20px',
              lineHeight: 1.8,
            }}
          >
            Core durability in mining parts comes from the steel's molecular
            structure. Our proprietary heat treatment ensures the hardened
            surface protects a tough core.
          </p>
          <button className='btn btn-primary' style={{ padding: '15px 30px' }}>
            Learn More About Our M-Process
          </button>
        </div>
      </section>
    </div>
  );
};

export default Manufacturing;
