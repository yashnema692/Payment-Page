// src/Payment.jsx
import React, { useState } from "react";

function Payment() {
  const [billingSameAsShipping, setBillingSameAsShipping] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState("razorpay");

  return (
    <div
      className="container-fluid py-4"
      style={{
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        backgroundColor: "#fff",
        minHeight: "100vh",
      }}
    >
      {/* Logo */}
      {/* <div className="text-start mb-3 px-3">
        <img
          src="data:image/png;base64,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" 
          alt="Logo"
          style={{ height: "50px", objectFit: "contain" }}
        />
      </div> */}

      <div className="container" style={{ maxWidth: "1100px" }}>
        <div className="row">
         
          <div className="col-lg-7 col-md-12 pe-lg-5">
          
            <div className="mb-4">
              {/* Logo */}
              <div className="text-start mb-3 px-3 d-flex align-items-center justify-content-between">
                <img
                  src="data:image/png;base64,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"
                  alt="Logo"
                  style={{ height: "50px", objectFit: "contain" }}
                />

                {/* Login Button */}
                <button
                  className="btn btn-link p-0"
                  style={{
                    fontSize: "14px",
                    fontWeight: "500",
                    textDecoration: "none",
                    color: "#0070f3",
                  }}
                  onClick={() => {
                    // 👉 handle login click (navigate or modal)
                    alert("Redirect to login page");
                  }}
                >
                  Log in
                </button>
              </div>

              {/* Contact Section */}
              <h5 className="fw-bold">Contact</h5>
              <input
                type="text"
                className="form-control rounded-0 mb-2"
                placeholder="Email or mobile phone number"
              />
              <div className="form-check">
                <input type="checkbox" className="form-check-input" id="news" />
                <label htmlFor="news" className="form-check-label small">
                  Email me with news and offers
                </label>
              </div>
              <hr />
            </div>

          
            <div className="mb-4">
              <h5 className="fw-bold">Delivery</h5>
              <select className="form-control rounded-0 mb-3">
                <option>India</option>
              </select>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <input
                    type="text"
                    className="form-control rounded-0"
                    placeholder="First name"
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <input
                    type="text"
                    className="form-control rounded-0"
                    placeholder="Last name"
                  />
                </div>
              </div>

              <input
                type="text"
                className="form-control rounded-0 mb-3"
                placeholder="Address"
              />
              <input
                type="text"
                className="form-control rounded-0 mb-3"
                placeholder="Apartment, suite, etc. (optional)"
              />

              <div className="row">
                <div className="col-md-4 mb-3">
                  <input
                    type="text"
                    className="form-control rounded-0"
                    placeholder="City"
                  />
                </div>
                <div className="col-md-4 mb-3">
                  <select className="form-control rounded-0">
                    <option>Madhya Pradesh</option>
                  </select>
                </div>
                <div className="col-md-4 mb-3">
                  <input
                    type="text"
                    className="form-control rounded-0"
                    placeholder="PIN code"
                  />
                </div>
              </div>

              <input
                type="text"
                className="form-control rounded-0 mb-2"
                placeholder="Phone"
              />
              <div className="form-check mb-3">
                <input type="checkbox" className="form-check-input" id="save" />
                <label htmlFor="save" className="form-check-label small">
                  Save this information for next time
                </label>
              </div>
              <hr />
            </div>

        
            <div className="mb-4">
              <h6 className="fw-bold">Shipping method</h6>
              <p className="text-muted small">
                Enter your shipping address to view available shipping methods.
              </p>
              <hr />
            </div>

            <div className="mb-4">
              <h5 className="fw-bold">Payment</h5>
              <p className="text-muted small">
                All transactions are secure and encrypted.
              </p>

          
              <div
                className={`form-check border p-3 mb-3 rounded ${
                  paymentMethod === "razorpay" ? "border-primary bg-light" : ""
                }`}
              >
                <input
                  className="form-check-input"
                  type="radio"
                  id="razorpay"
                  checked={paymentMethod === "razorpay"}
                  onChange={() => setPaymentMethod("razorpay")}
                />
                <label
                  htmlFor="razorpay"
                  className="form-check-label ms-2 w-100"
                >
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="fw-semibold">
                      Razorpay Secure (UPI, Cards, Wallets, NetBanking)
                    </span>
                    <div>
                      <img
                        src="data:image/png;base64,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"
                        alt="UPI"
                        height="20"
                        className="me-1"
                      />
                      <img
                        src="data:image/png;base64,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"
                        alt="Visa"
                        height="20"
                        className="me-1"
                      />
                      <img
                        src="data:image/png;base64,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"
                        alt="MasterCard"
                        height="20"
                        className="me-1"
                      />
                      <img
                        src="data:image/png;base64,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"
                        alt="NetBanking"
                        height="20"
                        className="me-1"
                      />
                      <span className="badge bg-secondary">+17</span>
                    </div>
                  </div>

                  {paymentMethod === "razorpay" && (
                    <div className="mt-3 text-center bg-light p-3 rounded border">
                      <img
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbrk8zSE08689JgsI_cncR27OSfE2KgWal2g&s"
                        alt="Redirect"
                        height="60"
                      />
                      <p className="text-muted small mt-2 mb-0">
                        After clicking “Pay now”, you will be redirected to
                        Razorpay Secure (UPI, Cards, Wallets, NetBanking) to
                        complete your purchase securely.
                      </p>
                    </div>
                  )}
                </label>
              </div>

            
              <div
                className={`form-check border p-3 mb-3 rounded ${
                  paymentMethod === "cod" ? "border-primary bg-light" : ""
                }`}
              >
                <input
                  className="form-check-input"
                  type="radio"
                  id="cod"
                  checked={paymentMethod === "cod"}
                  onChange={() => setPaymentMethod("cod")}
                />
                <label htmlFor="cod" className="form-check-label ms-2 w-100">
                  <span className="fw-semibold">Cash on Delivery (COD)</span>

                  {paymentMethod === "cod" && (
                    <div className="mt-3 bg-light p-2 text-center rounded border">
                      <span className="text-dark fw-normal">
                        COD fee of Rs.40 is added to Cash on Delivery
                      </span>
                    </div>
                  )}
                </label>
              </div>

              <hr />
            </div>

          <div className="mb-4">
  <h5 className="fw-bold">Billing address</h5>

  {/* Same as shipping address */}
  <div
    className={`form-check mb-2 p-3 rounded border ${
      billingSameAsShipping ? "border-primary bg-light" : ""
    }`}
  >
    <input
      type="radio"
      className="form-check-input"
      id="sameAsShipping"
      checked={billingSameAsShipping}
      onChange={() => setBillingSameAsShipping(true)}
    />
    <label className="form-check-label ms-2" htmlFor="sameAsShipping">
      Same as shipping address
    </label>
  </div>

  {/* Different billing address */}
  <div
    className={`form-check mb-3 p-3 rounded border ${
      !billingSameAsShipping ? "border-primary bg-light" : ""
    }`}
  >
    <input
      type="radio"
      className="form-check-input"
      id="differentBilling"
      checked={!billingSameAsShipping}
      onChange={() => setBillingSameAsShipping(false)}
    />
    <label className="form-check-label ms-2" htmlFor="differentBilling">
      Use a different billing address
    </label>
  </div>

  {/* Billing form only if "Use a different billing address" is selected */}
  {!billingSameAsShipping && (
    <div className="row g-2">
      <div className="col-12">
        <select className="form-select rounded-0">
          <option>India</option>
        </select>
      </div>
      <div className="col-md-6">
        <input type="text" className="form-control rounded-0" placeholder="First name" />
      </div>
      <div className="col-md-6">
        <input type="text" className="form-control rounded-0" placeholder="Last name" />
      </div>
      <div className="col-12">
        <input type="text" className="form-control rounded-0" placeholder="Address" />
      </div>
      <div className="col-12">
        <input
          type="text"
          className="form-control rounded-0"
          placeholder="Apartment, suite, etc. (optional)"
        />
      </div>
      <div className="col-md-6">
        <input type="text" className="form-control rounded-0" placeholder="City" />
      </div>
      <div className="col-md-3">
        <select className="form-select rounded-0">
          <option>Madhya Pradesh</option>
        </select>
      </div>
      <div className="col-md-3">
        <input type="text" className="form-control rounded-0" placeholder="PIN code" />
      </div>
      <div className="col-12">
        <input type="text" className="form-control rounded-0" placeholder="Phone (optional)" />
      </div>
    </div>
  )}
  <hr />
</div>


        
            <button
              className="btn w-100 py-2 rounded-4"
              style={{
                backgroundColor: "#1990C6",
                border: "none",
                color: "white",
              }}
            >
              Pay now
            </button>

            <div className="mt-3 small">
              <a href="#">Refund policy</a> · <a href="#">Shipping</a> ·{" "}
              <a href="#">Privacy policy</a> · <a href="#">Terms of service</a>
            </div>
          </div>

          <div className="col-lg-5 col-md-12">
            <div
              className="p-4 border mb-4"
              style={{ backgroundColor: "#f8f9fa" }}
            >
              <h6 className="fw-bold mb-3">Order summary</h6>
              <div className="d-flex justify-content-between mb-3">
                <div className="d-flex align-items-center">
                  <img
                    src="https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcROPjVRpSLSh8hDFqjy9Wt3ZLRJRe6y2hkNhN_CmUygtNoS7SwGioE6Bl2bYrx4zPOgelFSv395qw1zk0xaIpHGfRhMjgl5Grppr1CngO2rAsESFXRjTY5JNQ"
                    alt="Dress"
                    style={{
                      width: "60px",
                      height: "60px",
                      objectFit: "cover",
                      marginRight: "10px",
                    }}
                  />
                  <p className="mb-0 small">
                    Radiant Mustard Yellow Printed Midi Dress <br />
                    <span className="text-muted">S</span>
                  </p>
                </div>
                <strong>₹2,499.00</strong>
              </div>

              <div className="input-group mb-3">
                <input
                  type="text"
                  className="form-control rounded-0"
                  placeholder="Discount code or gift card"
                />
                <button className="btn btn-light border rounded-0">
                  Apply
                </button>
              </div>

              <div className="d-flex justify-content-between">
                <span className="text-muted small">Subtotal</span>
                <span className="text-muted small">₹2,499.00</span>
              </div>
              <div className="d-flex justify-content-between">
                <span className="text-muted small">Shipping</span>
                <span className="text-muted small">Enter shipping address</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between">
                <strong>Total</strong>
                <strong>INR ₹2,499.00</strong>
              </div>
              <p className="small text-muted">Including ₹0.00 in taxes</p>
              <button className="btn btn-dark w-100 py-2">Pay now</button>
            </div>

            <div className="text-center small text-muted">
              <a href="#" className="text-muted text-decoration-none me-2">
                Refund policy
              </a>
              <a href="#" className="text-muted text-decoration-none me-2">
                Shipping
              </a>
              <a href="#" className="text-muted text-decoration-none me-2">
                Privacy policy
              </a>
              <a href="#" className="text-muted text-decoration-none">
                Terms of service
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Payment;
