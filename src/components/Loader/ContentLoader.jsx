import React from 'react'

const ContentLoader = () => {
  return (
 
        <div className="w-100 d-flex justify-content-center align-items-center" style={{ minHeight: "300px" }}>
            <div className="text-center">
                <div className="spinner-border text-primary" role="status" style={{ width: "3rem", height: "3rem" }}>
                    <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-3">Loading...</p>
            </div>
        </div>
    
  )
}

export default ContentLoader