import React from "react";
import { useNavigate } from "react-router-dom";

//Programozott navigáció
const FeedbackForm = () => {
  const navigate = useNavigate();
  const HandleSubmit = (e) => {
    e.preventDefault();
    navigate("/thankyou");
  };
  return (
    <div>
      <h2>Feedback Form</h2>
      <form onSubmit={HandleSubmit}>
        <input type="text" placeholder="Your feedback" required />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default FeedbackForm;
