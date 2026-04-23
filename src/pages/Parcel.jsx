import React from "react";

function Parcel() {
  return (
    <section className="parcel">
      <h2>Send a Parcel</h2>
      <form>
        <label>Pickup City</label>
        <input type="text" placeholder="Pickup city" required />
        <label>Destination City</label>
        <input type="text" placeholder="Destination city" required />
        <label>Weight (kg)</label>
        <input type="number" min="1" defaultValue="1" required />
        <button type="submit">Calculate Rate</button>
      </form>
    </section>
  );
}

export default Parcel;
