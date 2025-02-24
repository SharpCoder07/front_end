import React from 'react';

const ProposalContent = () => {
    return (
            <div className="col-md-12">
                <div className="header">
                    <div className="card card-body p-5">
                        <div className="row">
                                <div className="row">
                                    <div className="col-12 col-md-6">
                                        <h6 className="text-uppercase text-body-secondary">From</h6>
                                        <p className="text-body-secondary mb-4">
                                            <strong className="text-body">Kenny Blankenship</strong> <br />
                                            CEO of Good Themes <br />
                                            123 Happy Walk Way <br />
                                            San Francisco, CA
                                        </p>

                                        <h6 className="text-uppercase text-body-secondary">Proposal ID</h6>
                                        <p className="mb-4">#SDF9823KD</p>
                                    </div>

                                    <div className="col-12 col-md-6 text-md-end">
                                        <h6 className="text-uppercase text-body-secondary">To</h6>
                                        <p className="text-body-secondary mb-4">
                                            <strong className="text-body">Jimmy LeBuyer</strong> <br />
                                            Acquisitions at Themers <br />
                                            236 Main St., #201 <br />
                                            Los Angeles, CA
                                        </p>

                                        <h6 className="text-uppercase text-body-secondary">Open Till</h6>
                                        <p className="mb-4">
                                            <time dateTime="2018-04-23">Apr 23, 2018</time>
                                        </p>
                                    </div>

                                    <div className="row">
                                        <div className="col-12">
                                            <div className="table-responsive">
                                                <table className="table my-4">
                                                    <thead>
                                                        <tr>
                                                            <th className="px-0 bg-transparent border-top-0">
                                                                <span className="h6">Description</span>
                                                            </th>
                                                            <th className="px-0 bg-transparent border-top-0">
                                                                <span className="h6">Hours</span>
                                                            </th>
                                                            <th className="px-0 bg-transparent border-top-0 text-end">
                                                                <span className="h6">Cost</span>
                                                            </th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        <tr>
                                                            <td className="px-0">Custom theme development</td>
                                                            <td className="px-0">125</td>
                                                            <td className="px-0 text-end">$6,250</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="px-0">Logo design</td>
                                                            <td className="px-0">15</td>
                                                            <td className="px-0 text-end">$750</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="px-0 border-top border-top-2">
                                                                <strong>Total amount due</strong>
                                                            </td>
                                                            <td colSpan="2" className="px-0 text-end border-top border-top-2">
                                                                <span className="h3">$7,000</span>
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>

                                            <hr className="my-5" />

                                            <h6 className="text-uppercase">Notes</h6>
                                            <p className="text-body-secondary mb-0">
                                                We really appreciate your business and if there’s anything else we can do, please let us know! 
                                                Also, should you need us to add VAT or anything else to this order, it’s super easy since this 
                                                is a template, so just ask!
                                            </p>

                                        </div>
                                    </div>

                                </div>

                        </div>
                    </div>
                </div>

            </div>
    );
}

export default ProposalContent;
