import "./App.css";
import Form from "./components/Form";

function App() {
  return (
    <div className="app">
      <div className="shape shape1"></div>
<div className="shape shape2"></div>
<div className="shape shape3"></div>
<div className="shape shape4"></div>
<div className="shape shape5"></div>

<div className="ring ring1"></div>
<div className="ring ring2"></div>

<div className="triangle triangle1"></div>
<div className="triangle triangle2"></div>

<div className="dots dots1"></div>
<div className="dots dots2"></div>
      <div className="hero">
        <p className="subtitle">LIVE PARTICIPATION</p>

        <h1>
          ART CONTEST
          <br />
          REGISTRATION
        </h1>

        <p className="description">
          Showcase your creativity and participate in our annual Art Contest.
          Fill in the registration form below and upload your masterpiece.
        </p>
      </div>

      <div className="form-container">
        <div className="left-section">
          <h2>Join the Contest</h2>

          <div className="info">
            <p>
              <strong>Theme</strong>
              <br />
              Nature & Imagination
            </p>

            <p>
              <strong>Registration Ends</strong>
              <br />
              30 September 2026
            </p>

            <p>
              <strong>Prize Pool</strong>
              <br />
              ₹50,000
            </p>

            <p>
              <strong>Venue</strong>
              <br />
              Online Submission
            </p>
          </div>
        </div>

        <div className="right-section">
          <Form />
        </div>
      </div>

    </div>
    
  );
}

export default App;
