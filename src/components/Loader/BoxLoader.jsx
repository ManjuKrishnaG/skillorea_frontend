const BoxLoader = ({ title }) => {
    return (
        <>
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '16px'
            }}>
                <div style={{
                    width: '40px',
                    height: '40px',
                    border: '3px solid #f3f3f3',
                    borderTop: '3px solid #007BFF',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite'
                }}></div>

                <div style={{
                    fontSize: '16px',
                    fontWeight: '500',
                    color: '#6c757d'
                }}>
                    {title}
                </div>

                {/* Optional: Add subtle skeleton shimmer effect */}
                <div style={{
                    display: 'flex',
                    gap: '8px',
                    marginTop: '8px'
                }}>
                    {[1, 2, 3].map(i => (
                        <div
                            key={i}
                            style={{
                                width: '60px',
                                height: '20px',
                                backgroundColor: '#e9ecef',
                                borderRadius: '4px',
                                animation: `shimmer 1.5s ease-in-out ${i * 0.2}s infinite alternate`
                            }}
                        />
                    ))}
                </div>
            </div>

            <style>
                {
                    ` @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  
  @keyframes shimmer {
    0% { opacity: 0.6; }
    100% { opacity: 1; }
  }`
                }
            </style>
        </>

    )
}

export default BoxLoader