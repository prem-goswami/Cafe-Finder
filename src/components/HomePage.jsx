import React, { useState } from "react";

import "./AppStyles.css";
import GetLocation from "./GetLocation";

export const HomePage = () => {
  return (
    <div className="homepage">
      <h1>☕️ Cafe Curator 🍵</h1>
      <p>Find and save the best cafes near you.</p>
      <GetLocation />
    </div>
  );
};
