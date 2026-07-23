import React, { useState } from 'react';
import '../styles/website.css';
import '../styles/form.css';

function MyForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    address: '',
    problem: '',
    solution: '',
    toolsUsed: '',
    deliverables: [],
    startDate: '',
    completionDate: '',
    budget: '',
    additionalInfo: '',
    website: "",
  });

  const requiredFields = [
    "firstName",
    "lastName",
    "email",
    "phoneNumber",
    "problem",
    "solution",
    "budget",
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    // ✅ checkbox handling
    if (type === "checkbox") {
      setFormData((prev) => {
        const updated = checked
          ? [...prev.deliverables, value]
          : prev.deliverables.filter((item) => item !== value);

        return { ...prev, deliverables: updated };
      });
      return;
    }

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ required fields check
    const missingField = requiredFields.find(
      (field) => !formData[field]?.trim()
    );

    if (missingField) {
      alert(`Please fill out: ${missingField}`);
      return;
    }

    // ✅ deliverables required
    if (formData.deliverables.length === 0) {
      alert("Please select at least one deliverable");
      return;
    }

    // ✅ "Other" rule enforcement
    const hasOther = formData.deliverables.includes("other");

    if (hasOther && !formData.additionalInfo?.trim()) {
      alert(
        "You selected 'Other' — please describe it in the Additional Information section."
      );
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setTimeout(() => {
      window.location.href = "/booking-success";
        }, 500);

        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phoneNumber: '',
          address: '',
          problem: '',
          solution: '',
          toolsUsed: '',
          deliverables: [],
          startDate: '',
          completionDate: '',
          budget: '',
          additionalInfo: '',
        });
      } else {
        alert("Failed to send");
      }
    } catch (err) {
      alert("Server error");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
    <h2 className='form-header-b'>Contact Details</h2>
        
<div className="form-grid">

  <div className="field">
    <label>
      <span className="form-text-b">First name *</span>
      <input
        type="text"
        name="firstName"
        value={formData.firstName}
        onChange={handleChange}
      />
    </label>
  </div>

  <div className="field">
    <label>
      <span className="form-text-b">Last name *</span>
      <input
        type="text"
        name="lastName"
        value={formData.lastName}
        onChange={handleChange}
      />
    </label>
  </div>

  <div className="field">
    <label>
      <span className="form-text-b">Email *</span>
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
      />
    </label>
  </div>

  <div className="field">
    <label>
      <span className="form-text-b">Phone *</span>
      <input
        type="tel"
        name="phoneNumber"
        value={formData.phoneNumber}
        onChange={handleChange}
      />
    </label>
  </div>

</div>

    <h2 className='form-header-b'>Project Details</h2>
  
  <label className="field">
    <p>What problem are you trying to solve?</p>
    <textarea name="problem" value={formData.problem} onChange={handleChange} />
  </label>

  <label className="field">
    <p>What workflows, tasks, or processes should this solution support?</p>
    <textarea name="solution" value={formData.solution} onChange={handleChange} />
  </label>

  <label className="field">
    <p>Do you currently use any tools, software, or data sources that this project needs to integrate with?</p>
    <textarea name="toolsUsed" value={formData.toolsUsed} onChange={handleChange} />
  </label>

    <div className="field">
    <p>What format(s) are expected as deliverables?</p>

    <div className="checkbox-grid">

      <label className="checkbox-card">
        <input type="checkbox" name="deliverables" value="Dashboard/Reports" onChange={handleChange}/>
        <span>Dashboard/Reports</span>
      </label>

      <label className="checkbox-card">
        <input type="checkbox" name="deliverables" value="Automation scripts" onChange={handleChange}/>
        <span>Automation scripts</span>
      </label>

      <label className="checkbox-card">
        <input type="checkbox" name="deliverables" value="Web application" onChange={handleChange}/>
        <span>Web application</span>
      </label>

      <label className="checkbox-card">
        <input type="checkbox" name="deliverables" value="Data pipeline" onChange={handleChange}/>
        <span>Data pipeline</span>
      </label>

      <label className="checkbox-card">
        <input type="checkbox" name="deliverables" value="API integration" onChange={handleChange}/>
        <span>API integration</span>
      </label>

      <label className="checkbox-card">
        <input type="checkbox" name="deliverables" value="AI Assistant" onChange={handleChange}/>
        <span>AI assistant</span>
      </label>

      <label className="checkbox-card">
        <input type="checkbox" name="deliverables" value="Other" onChange={handleChange}/>
        <span>Other</span>
      </label>
    </div>
    </div>

<h2 className='form-header-b'>Timeline & Budget</h2>

<div className="date-grid">

  <label className="date-field">
    <p className="form-text-b">Ideal start date</p>
    <input
      type="date"
      name="startDate"
      value={formData.startDate}
      onChange={handleChange}
      className="date-input full-click-date"
      onClick={(e) => e.target.showPicker?.()}
    />
  </label>

  <label className="date-field">
    <p className="form-text-b">Desired completion</p>
    <input
      type="date"
      name="completionDate"
      value={formData.completionDate}
      onChange={handleChange}
      className="date-input"
      onClick={(e) => e.target.showPicker?.()}
    />
  </label>

</div>
              
<div>
  <p className='form-text-b'>
    Estimate budget range
  </p>

  <label>
    <input
      type="radio"
      name="budget"
      value="$2500 - $5000"
      checked={formData.budget === "$2500 - $5000"}
      onChange={handleChange}
    />
    $2500 - $5000
  </label>

  <label>
    <input
      type="radio"
      name="budget"
      value="$5000 - $10,000"
      checked={formData.budget === "$5000 - $10,000"}
      onChange={handleChange}
    />
    $5000 - $10,000
  </label>

  <label>
    <input
      type="radio"
      name="budget"
      value="$10,000+"
      checked={formData.budget === "$10,000+"}
      onChange={handleChange}
    />
    $10,000+
  </label>

  <label>
    <input
      type="radio"
      name="budget"
      value="Not sure (need guidance)"
      checked={formData.budget === "Not sure (need guidance)"}
      onChange={handleChange}
    />
    Not sure (need guidance)
  </label>
</div>
    <h2 className='form-header-b'>Additional Information</h2>

        <label className="field">
    <p>Is there anything else that you would like us to know</p>
    <textarea name="additionalInfo" value={formData.additionalInfo} onChange={handleChange} />
  </label>

      <button type="submit" className='submitbtn' >Submit Application</button>

  <div className="honeypot">
    <label>
      Leave this field empty
      <input
        type="text"
        name="website"
        value={formData.website || ""}
        onChange={handleChange}
        autoComplete="off"
      />
    </label>
  </div>

    </form>
  );
}

export default MyForm;