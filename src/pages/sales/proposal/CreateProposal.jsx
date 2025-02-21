import React from 'react';
import AppSidebar from '../../../components/AppSidebar';
import AppHeader from '../../../components/AppHeader';
import PageHeader from '../../../components/PageHeader';
import { proposalStatusOptions } from '../../../../src/utils/StatusPriorityUtils';
import { IoSettingsOutline } from "react-icons/io5";
import { GrCheckmark } from "react-icons/gr";


const CreateProposal = () => {
  return (
    <>
      <AppSidebar />
      <div className="main-content">
        <AppHeader />
        <div className="container-fluid">
          <PageHeader title="Create Proposal" className="btn btn-sm btn-primary" link_to="/proposals" button_label="Back" />

          <div className="card mt-4 shadow-sm">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">Proposal Details</h5>
            </div>
            <div className="card-body">
              <form>
                <div className="row">
                  {/* Left Column */}
                  <div className="col-12 col-xl-6">
                    <div className="mb-3">
                      <label htmlFor="subject" className="form-label">Subject</label>
                      <input type="text" className="form-control" name="subject" id="subject" />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="related" className="form-label">Related</label>
                      <input type="text" className="form-control" name="related" id="related" />
                    </div>

                    <div className="row">
                      <div className="col-6">
                        <div className="mb-3">
                          <label htmlFor="date" className="form-label">Date</label>
                          <input type="date" className="form-control" name="date" id="date" />
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="mb-3">
                          <label htmlFor="open_till" className="form-label">Open Till</label>
                          <input type="date" className="form-control" name="open_till" id="open_till" />
                        </div>
                      </div>
                    </div>

                    <div className="row">
                      <div className="col-6">
                        <div className="mb-3">
                          <label htmlFor="currency" className="form-label">Currency</label>
                          <input type="text" className="form-control" name="currency" id="currency" />
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="mb-3">
                          <label htmlFor="discount_type" className="form-label">Discount Type</label>
                          <input type="text" className="form-control" name="discount_type" id="discount_type" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="col-12 col-xl-6">
                    <div className="row">
                      <div className="col-6">
                        <div className="mb-3">
                          <label htmlFor="status" className="form-label">Status</label>
                          <select className="form-control" name="status" id="status">
                            <option value="">Select Status</option>
                            {proposalStatusOptions?.map((option, index) => (
                              <option key={index} value={option.value}>{option.label}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="mb-3">
                          <label htmlFor="assign" className="form-label">Assign</label>
                          <input type="text" className="form-control" name="assign" id="assign" />
                        </div>
                      </div>
                    </div>

                    <div className="mb-3">
                      <label htmlFor="to" className="form-label">To</label>
                      <input type="text" className="form-control" name="to" id="to" />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="address" className="form-label">Address</label>
                      <textarea className="form-control" name="address" id="address" rows="3"></textarea>
                    </div>

                    <div className="row">
                      <div className="col-6">
                        <div className="mb-3">
                          <label htmlFor="city" className="form-label">City</label>
                          <input type="text" className="form-control" name="city" id="city" />
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="mb-3">
                          <label htmlFor="state" className="form-label">State</label>
                          <input type="text" className="form-control" name="state" id="state" />
                        </div>
                      </div>
                    </div>

                    <div className="row">
                      <div className="col-6">
                        <div className="mb-3">
                          <label htmlFor="country" className="form-label">Country</label>
                          <select className="form-control" name="country" id="country">
                            <option value="">Select Country</option>
                          </select>
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="mb-3">
                          <label htmlFor="zipcode" className="form-label">Zipcode</label>
                          <input type="text" className="form-control" name="zipcode" id="zipcode" maxLength={6} />
                        </div>
                      </div>
                    </div>

                    <div className="row">
                      <div className="col-6">
                        <div className="mb-3">
                          <label htmlFor="email" className="form-label">Email</label>
                          <input type="email" className="form-control" name="email" id="email" />
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="mb-3">
                          <label htmlFor="phone" className="form-label">Phone</label>
                          <input type="text" className="form-control" name="phone" id="phone" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <hr />

                {/* Input Group - 2 Columns */}
                <div className="row">
                  <div className="col-xl-4">
                    <div className="input-group mt-3">
                      <select className="form-control" name="item" id="item">
                        <option value="">Select Item</option>
                        {proposalStatusOptions?.map((option, index) => (
                          <option key={index} value={option.value}>{option.label}</option>
                        ))}
                      </select>
                      <button type="button" className="btn btn-light">+</button>
                    </div>
                  </div>

                  {/* Quantity Radio Buttons */}
                  <div className="col-xl-8">
                    <div className="mt-3 text-end">
                      <label className="me-2">Show quantity as:</label>
                      <div className="form-check form-check-inline">
                        <input className="form-check-input" type="radio" name="quantity" id="quantity1" />
                        <label className="form-check-label" htmlFor="quantity1">Quantity</label>
                      </div>
                      <div className="form-check form-check-inline">
                        <input className="form-check-input" type="radio" name="quantity" id="hours" />
                        <label className="form-check-label" htmlFor="hours">Hours</label>
                      </div>
                      <div className="form-check form-check-inline">
                        <input className="form-check-input" type="radio" name="quantity" id="qty_hours" />
                        <label className="form-check-label" htmlFor="qty_hours">Qty/Hours</label>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Table */}
                <div className="row">
                  <div className="table-responsive mt-3">
                    <table className="table table-sm estimate-items-table items table-main-estimate-edit has-calculations no-mtop">
                      <thead>
                        <tr>
                          <th width="20%" align="left">Item</th>
                          <th width="25%" align="left">Description</th>
                          <th width="10%" align="right">Qty</th>
                          <th width="15%" align="right">Rate</th>
                          <th width="20%" align="right">Tax</th>
                          <th width="10%" align="right">Amount</th>
                          <th align="center"><IoSettingsOutline /></th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td><textarea name="item" rows="2" className="form-control" placeholder="Item"></textarea></td>
                          <td><textarea name="description" rows="2" className="form-control" placeholder="Description"></textarea></td>
                          <td><input type="number" name="quantity" min="0" defaultValue="1" className="form-control" placeholder="Qty" /></td>
                          <td><input type="number" name="rate" placeholder="Rate" className="form-control" /></td>
                          <td>
                            <select className="form-control">
                              <option value="5%">5%</option>
                              <option value="10%">10%</option>
                              <option value="15%">15%</option>
                            </select>
                          </td>
                          <td><input type="text" className="form-control" placeholder="Amount" /></td>
                          <td><button type="button" className="btn btn-primary btn-sm"> <GrCheckmark /> </button></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <hr />
                <div className="row">
                    <div className="col-md-6"></div>
                    <div className="col-md-6">
                      <div className="table-responsive">
                        <table className="table table-borderless text-end mb-0">
                          <tbody>
                            <tr>
                              <td>Sub Total:</td>
                              <td data-subtotal="0" className="fw-bold">INR 0.00</td>
                            </tr>
                            <tr>
                              <td>Discount:</td>
                              <td data-discount="0" className="fw-bold text-danger">INR 0.00</td>
                            </tr>
                            <tr>
                              <td>Adjustment:</td>
                              <td data-adjustment="0" className="fw-bold">INR 0.00</td>
                            </tr>
                            <tr className="border-top">
                              <td><strong>Total:</strong></td>
                              <td data-total="0" className="fw-bold fs-5">INR 0.00</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                <div className="text-end mt-3">
                  <button type="submit" className="btn btn-light me-2">Save & Send</button>
                  <button type="submit" className="btn btn-primary">Save</button>
                </div>

              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateProposal;
