import React, { useState } from 'react'
import AppHeader from '../../../components/AppHeader'
import AppSidebar from '../../../components/AppSidebar'
import PageHeader from '../../../components/PageHeader'
import { currencyOptions } from '../../../utils/StatusPriorityUtils'
import { proposalStatusOptions } from '../../../utils/StatusPriorityUtils'
import DocumentForm from '../../../components/DocumentForm'
import TagsInput from '../../../components/TagsInput'

const CreateEstimate = () => {
    const [tags, setTags] = useState([])
    return (
        <>
            <AppSidebar />
            <div className="main-content">
                <AppHeader />
                <div className="container-fluid">
                    <PageHeader title="Create Estimate" className="btn btn-sm btn-primary" link_to="/estimates" button_label="Back" />

                    <div className="card mt-4 shadow-sm">
                        <div className="card-body">
                            <form>
                                <div className="row">
                                    {/* Left Column */}
                                    <div className="col-12 col-xl-6">
                                        <div className="mb-3">
                                            <label htmlFor="customer" className="form-label">Customer</label>
                                            <input type="text" className="form-control" name="customer" id="customer" />
                                        </div>
                                        <div className="row">
                                            <div className="col-6">
                                                <div className="mb-3">
                                                    <label htmlFor="bill_to" className="form-label">Bill To</label>
                                                    <textarea className="form-control" name="bill_to" id="bill_to" rows="3"></textarea>
                                                </div>
                                            </div>
                                            <div className="col-6">
                                                <div className="mb-3">
                                                    <label htmlFor="ship_to" className="form-label">Ship To</label>
                                                    <textarea className="form-control" name="bill_to" id="bill_to" rows="3"></textarea>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mb-3">
                                            <label htmlFor="estimate_number" className="form-label">Estimate Number</label>
                                            <div className="input-group">
                                                <span className="input-group-text">#</span>
                                                <input type="text" className="form-control" name="estimate_number" id="estimate_number" />
                                            </div>
                                        </div>
                                        <div className="row">
                                            <div className="col-6">
                                                <div className="mb-3">
                                                    <label htmlFor="estimate_date" className="form-label">Estimate Date</label>
                                                    <input type="date" className="form-control" name="estimate_date" id="estimate_date" />
                                                </div>
                                            </div>
                                            <div className="col-6">
                                                <div className="mb-3">
                                                    <label htmlFor="expiry_date" className="form-label">Expiry Date</label>
                                                    <input type="date" className="form-control" name="expiry_date" id="expiry_date" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    {/* Right Column */}
                                    <div className="col-12 col-xl-6">
                                        <div className="mb-3">
                                            <label htmlFor="tags" className="form-label">Tags</label>
                                            <TagsInput tags={tags} setTags={setTags} />
                                        </div>
                                        <div className="row">
                                            <div className="col-6">
                                                <div className="mb-3">
                                                    <label htmlFor="currency" className="form-label">Currency</label>
                                                    <select className="form-control form-select" name="currency" id="currency" defaultValue={'inr'}>
                                                        <option value="">Select Currency</option>
                                                        {currencyOptions?.map((option, index) => (
                                                            <option key={index} value={option.value}>{option.label}</option>
                                                        ))}
                                                    </select>                                                </div>
                                            </div>
                                            <div className="col-6">
                                                <div className="mb-3">
                                                    <label htmlFor="status" className="form-label">Status</label>
                                                    <select className="form-control form-select" name="status" id="status" defaultValue={'draft'}>
                                                        <option value="">Select Status</option>
                                                        {proposalStatusOptions?.map((option, index) => (
                                                            <option key={index} value={option.value}>{option.label}</option>
                                                        ))}
                                                    </select>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="mb-3">
                                            <label htmlFor="reference" className="form-label">Reference #</label>
                                            <input type="text" className="form-control" name="reference" id="reference" />
                                        </div>
                                        <div className="row">
                                            <div className="col-6">
                                                <div className="mb-3">
                                                    <label htmlFor="sales_agent" className="form-label">Sales Agent</label>
                                                    <input type="text" className="form-control" name="sales_agent" id="sales_agent" />
                                                </div>
                                            </div>
                                            <div className="col-6">
                                                <div className="mb-3">
                                                    <label htmlFor="discount_type" className="form-label">Discount Type</label>
                                                    <select className="form-control form-select" name="discount_type" id="discount_type">
                                                        <option value="">Select Discount Type</option>
                                                        <option value="fixed">Fixed</option>
                                                        <option value="percentage">Percentage</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="mb-3">
                                            <label htmlFor="notes" className="form-label">Admin Notes</label>
                                            <textarea className="form-control" name="notes" id="notes" rows="3"></textarea>
                                        </div>
                                    </div>
                                </div>
                                <hr />
                                <div className="row">
                                    <DocumentForm />
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default CreateEstimate