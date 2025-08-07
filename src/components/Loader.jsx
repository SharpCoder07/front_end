import React from 'react'

const Loader = () => {
    return (
        <div
            className="d-flex justify-content-center align-items-center"
            style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: 'rgba(255,255,255,0.8)',
                zIndex: 10,
            }}
            aria-busy="true"
            aria-label="Loading"
        >
            <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
            </div>
        </div>
    )
}

export default Loader