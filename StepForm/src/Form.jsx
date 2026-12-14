
import React, { useState } from "react";

function Form() {

    let [step, setstep] = useState(1);
    let [submit, setsubmit] = useState(false)
    let [form, setform] = useState({
        fname: "",
        lname: "",
        email: "",
        phone: "",
        company: "",
        position: "",
        experience: "",
        industry: "",
        cardholder: "",
        cardnumber: "",
        expiry: "",
        cvv: ""
    });

    return (
        <>
            {submit && (
    <div className="success-overlay">
        <div className="success-popup">
            <h2>🎉</h2>
            <h3>Form Submitted Successfully!</h3>
            <p>Your information has been submitted.</p>

            <button onClick={() => setsubmit(false)}>
                Close
            </button>
        </div>
    </div>
)}
<div className="container">
                    {/* Stepper */}

                    <div className="steps">

                        <div className="step">
                            <div className="circle active">1</div>
                            <p>Personal Info</p>
                        </div>

<div className={step >= 2 ? "line active" : "line"}></div>
                        <div className="step">
                            <div className={step >= 2 ? "circle active" : "circle"}>2</div>
                            <p>Professional Info</p>
                        </div>

<div className={step >= 3 ? "line active" : "line"}></div>
                        <div className="step">
                            <div className={step >= 3 ? "circle active" : "circle"}>3</div>
                            <p>Billing Info</p>
                        </div>

                    </div>

                    {/* Form Content */}

                    <div className="form-content">

                        <h2>
                            {step === 1
                                ? "Personal Information"
                                : step === 2
                                    ? "Professional Information"
                                    : "Billing Information"}
                        </h2>

                        {/* Step 1 */}

                        {step === 1 && (
                            <>
                                <div className="input-row">

                                    <div className="input-group">
                                        <label>First Name</label>
                                        <input type="text" placeholder="Enter first name" value={form.fname}
                                            onChange={(e) => setform({
                                                ...form,
                                                fname: e.target.value
                                            })} />
                                    </div>

                                    <div className="input-group">
                                        <label>Last Name</label>
                                        <input type="text" placeholder="Enter last name" value={form.lname}
                                            onChange={(e) => setform({
                                                ...form,
                                                lname: e.target.value
                                            })} />
                                    </div>

                                </div>

                                <div className="input-group">
                                    <label>Email Address</label>
                                    <input type="email" placeholder="Enter email address" value={form.email} onChange={(e) => setform({ ...form, email: e.target.value })} />
                                </div>

                                <div className="input-group">
                                    <label>Phone Number</label>
                                    <input type="tel" placeholder="Enter phone number" value={form.phone} onChange={(e) => setform({ ...form, phone: e.target.value })} />
                                </div>
                            </>
                        )}

                        {/* Step 2 */}

                        {step === 2 && (
                            <>
                                <div className="input-group">
                                    <label>Company</label>
                                    <input type="text" placeholder="Enter company name" value={form.company} onChange={(e) => setform({
                                        ...form,
                                        company: e.target.value
                                    })} />
                                </div>

                                <div className="input-group">
                                    <label>Position</label>
                                    <input type="text" placeholder="Enter your position" value={form.position} onChange={(e) => setform({ ...form, position: e.target.value })} />
                                </div>

                                <div className="input-group">
                                    <label>Years of Experience</label>
                                    <input type="number" placeholder="Enter experience" value={form.experience} onChange={(e) => setform({ ...form, experience: e.target.value })} />
                                </div>

                                <div className="input-group">
                                    <label>Industry</label>
                                    <input type="text" placeholder="Enter industry" value={form.industry} onChange={(e) => setform({ ...form, industry: e.target.value })} />
                                </div>
                            </>
                        )}

                        {/* Step 3 */}

                        {step === 3 && (
                            <>
                                <div className="input-group">
                                    <label>Cardholder Name</label>
                                    <input type="text" placeholder="Enter cardholder name"  value={form.cardholder} onChange={(e) => setform({ ...form, cardholder: e.target.value })} />
                                </div>

                                <div className="input-group">
                                    <label>Card Number</label>
                                    <input type="text" placeholder="Demo only" value={form.cardnumber} onChange={(e) => setform({ ...form, cardnumber: e.target.value })} />
                                </div>

                                <div className="input-row">

                                    <div className="input-group">
                                        <label>Expiry Date</label>
                                        <input type="text" placeholder="MM/YY" value={form.expiry} onChange={(e) => setform({ ...form, expiry: e.target.value })} />
                                    </div>

                                    <div className="input-group">
                                        <label>CVV</label>
                                        <input type="password" placeholder="Demo only" value={form.cvv} onChange={(e) => setform({ ...form, cvv: e.target.value })} />
                                    </div>

                                </div>
                            </>
                        )}

                        {/* Buttons */}

                        <div className="buttons">

                            <button
                                disabled={step === 1}
                                onClick={() => setstep(step - 1)}
                            >
                                ‹ Previous
                            </button>

                            <button
                                onClick={() => {
                                    if (step < 3) {
                                        setstep(step + 1);
                                    }
                                    else {

                                        localStorage.setItem("formData", JSON.stringify(form));
                                        setsubmit(true);
                                    }

                                }}
                            >
                                {step === 3 ? "Submit" : "Next ›"}
                            </button>
                        </div>

                    </div>

                </div >
            
            
        </>
    );
}

export { Form };
