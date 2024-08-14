import React from 'react'
import { Link } from 'react-router-dom'

export default function PageHeader(data) {
  return (
    <>
        {/* <--HEADER --> */}
        <div className="header">
            {/* <--Body --> */}
            <div className="header-body">
                <div className="row align-items-end">
                    <div className="col">
                        {/* <--Pretitle --> */}
                        <h6 className="header-pretitle">
                            Overview
                        </h6>
                        {/* <--Title --> */}
                        <h1 className="header-title">
                            {data.title}
                        </h1>
                    </div>
                    <div className="col-auto">
                    {
                        data.button_label !== undefined && data.button_label !== '' ?
                        (
                        <Link to={data.link_to} className="btn btn-primary lift">
                            {data.button_label}
                        </Link>
                        )
                        : ""
                    }      
                    </div>
                </div>  
                {/* <--/ .row --> */}
            </div>  
            {/* <--/ .header-body --> */}
        </div>
        {/* <--/ .header --> */}

    </>
  )
}
