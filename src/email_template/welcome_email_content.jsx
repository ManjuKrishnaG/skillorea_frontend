import React from 'react';
// import New_Logo from "../assets/images/logos/dashboard-logo-blue.png";

const StudySmartEmail = () => {
  return (
    <div
      style={{
        backgroundColor: '#f9f9f9',
        overflowX: 'hidden',
        height:'100vh',
        fontSize:'14px !important'
      }}
    >
      <div
        className="card border-0 rounded-0 container"
        style={{
          maxWidth: '500px',
          margin: '0 auto',
          backgroundColor: '#ffffff',
          borderRadius: '8px',
          padding:'0px',
        }}
      >
        {/* Header Section */}
        <div className="pt-3 px-3 text-start">
          <img
            src={New_Logo} // Replace with actual logo URL
            alt="Study Smart Logo"
            className="mb-1"
             
          />
          <div className="row align-items-center">
            <div className="col-12 col-md-7">
              <h3 style={{ color: '#333', margin: '0' }}>
                Welcome to{' '}
                <br />
                <span style={{ color: '#1F0063', fontWeight: 'bold' }}>
                  Skillorea
                </span>
              </h3>
              <p style={{ color: '#555', marginTop: '10px' }}>
                Your Journey To Academic Excellence Begins Here
              </p>
            </div>
            <div className="col-12 col-md-5 text-center">
              <img
                src="https://s3-alpha-sig.figma.com/img/81f5/e228/3c39add667161149adaa2fdad0809b78?Expires=1737936000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=EzcNqtzjLNdUlM55mSR3H8AueZ4~y5RTb49qydpJYXAV-~hO3vz-12nKYhkrkdcAQAZqnrQwIirePctYvkirDmRgR-5GpFELmWciIl6--YFldgMD6mqLbKYSaADALXc4ePQcj0v8UP4ESyjrTJmQmr9t~dwCxBm7Uv28CmnzB7PHKZcDlu1whMkvfPPzjubknBDAAhQjbYQY83H1-PCqVt1BU1hKdjJ31wlbw6Vtjn5lKH70nJ49n-kbmL-PJKyzA3duiEotdCbmmOwm5B6IZmXy4EAqg5Qlez-0TbQvVKTYs8xTyb-CJY6wmxrb5-UumcQOOCVoMcIMr5EWXGybsA__"
                alt="Student Illustration"
                className="img-fluid"                
              />
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="pt-3 px-3">
          <p className="fw-semibold mb-2" style={{ color: '#170645', fontSize: '23px' }}>Hey Harish,</p>
          <p style={{ color: '#555', fontSize: '13px', lineHeight: '1.6' }}>
            Welcome aboard Study Smart - Your personal Launchpad to academic Excellence!
            <br />
            <br />
            <span style={{fontSize: '15px'}}>Your Unique ID:</span>{' '}
            <span style={{ color: '#170645', fontWeight: 'bold' }}>ST-x4YM55</span>
            <br />
            <br />
            As a <strong style={{color:'#170645'}}>6th Grader</strong>, you're about to discover a treasure trove of Study
            Smart strategies and powerful learning tools that'll transform your academic journey.
            <br />
            <br />
            Get ready to unlock your full potential and soar new heights! We’re thrilled to be your
            partner in making your studies a success.
          </p>
        </div>

        {/* Call-to-Action Section */}
        <div className="p-3 text-center" style={{ backgroundColor: '#170645', color: '#ffffff' }}>
          <p style={{ margin: '0', fontSize: '13px' }}>Ready to shine? Let’s begin your success story!</p>
          <p style={{ margin: '20px 0 0',fontSize: '13px' }}>
            Best Regards,
            <br />
            <span style={{fontSize:'12px'}}>The Smart Study Team</span>
          </p>
        
          <p style={{ margin: '20px 0 0 0' }}>
            <a href="#" className="px-2 py-1" style={{ color: '#fff', textDecoration: 'none', margin: '0 5px',border:'1px solid white', borderRadius:'50px' }}>
            <i class="fa-brands fa-instagram"></i>
            </a>
           
            <a href="#" className="px-2 py-1" style={{ color: '#fff', textDecoration: 'none', margin: '0 5px',border:'1px solid white', borderRadius:'50px' }}>
            <i class="fa-brands fa-facebook"></i>
            </a>
           
            <a href="#" className="px-2 py-1" style={{ color: '#fff', textDecoration: 'none', margin: '0 5px',border:'1px solid white', borderRadius:'50px' }}>
            <i class="fa-brands fa-twitter"></i>
            </a>
           
            <a href="#" className="px-2 py-1" style={{ color: '#fff', textDecoration: 'none', margin: '0 5px',border:'1px solid white', borderRadius:'50px' }}>
            <i class="fa-brands fa-linkedin"></i>
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default StudySmartEmail;
