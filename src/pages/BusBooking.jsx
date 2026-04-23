import React, { useContext, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { FlightContext } from "../context/FlightContext";

function BusBooking() {
  const navigate = useNavigate();
  const { searchFlight } = useContext(FlightContext);
  const [sortBy, setSortBy] = useState("Departure Time");
  const [timeFilter, setTimeFilter] = useState("Morning");

  const buses = [
    { id: 1, company: "Volcano Express", depart: "08:00", arrive: "11:30", duration: "3h 30m", price: "3,500", seats: 12, tag: "Fastest", color: "violet" },
    { id: 2, company: "Ritco Express", depart: "09:00", arrive: "01:00", duration: "4h 00m", price: "2,800", seats: 24, tag: "Best Value", color: "violet" },
    { id: 3, company: "Volcano Express", depart: "10:30", arrive: "02:00", duration: "3h 30m", price: "3,500", seats: 7, tag: "", color: "violet" },
    { id: 4, company: "Horizon Express", depart: "12:00", arrive: "04:30", duration: "4h 30m", price: "3,000", seats: 18, tag: "", color: "orange" },
    { id: 5, company: "Ritco Express", depart: "02:00", arrive: "06:00", duration: "4h 00m", price: "2,800", seats: 31, tag: "", color: "violet" },
    { id: 6, company: "Stella Express", depart: "04:00", arrive: "07:45", duration: "3h 45m", price: "4,200", seats: 3, tag: "Almost Full", color: "teal" }
  ];

  // Filter buses by departure time
  const getTimeCategory = (time) => {
    const hour = parseInt(time.split(":")[0], 10);
    if (hour >= 6 && hour < 12) return "Morning";
    if (hour >= 12 && hour < 18) return "Afternoon";
    return "Evening";
  };

  // Filter and sort buses
  const filteredAndSortedBuses = useMemo(() => {
    let filtered = buses.filter(bus => getTimeCategory(bus.depart) === timeFilter);

    // Apply sorting
    if (sortBy === "Lowest Price") {
      filtered.sort((a, b) => parseInt(a.price.replace(",", ""), 10) - parseInt(b.price.replace(",", ""), 10));
    } else if (sortBy === "Fastest") {
      const getDurationMinutes = (duration) => {
        const parts = duration.match(/(\d+)h\s*(\d+)m/);
        return parts ? parseInt(parts[1]) * 60 + parseInt(parts[2]) : 0;
      };
      filtered.sort((a, b) => getDurationMinutes(a.duration) - getDurationMinutes(b.duration));
    } else {
      // Default: Departure Time
      filtered.sort((a, b) => a.depart.localeCompare(b.depart));
    }

    return filtered;
  }, [sortBy, timeFilter]);

  const handleSelectSeat = (bus) => {
    searchFlight({
      from: "Kigali",
      to: "Huye",
      date: "2025-07-15",
      passengers: "1",
      company: bus.company,
      depart: bus.depart,
      arrive: bus.arrive,
      duration: bus.duration,
      price: bus.price
    });
    navigate("/booking");
  };

  return (
    <section className="bus-results-page">
      <div className="shell">
        <div className="bus-search-strip">
          <div className="search-pill">Kigali → Huye</div>
          <div className="search-pill">Tomorrow, 15 Jul 2025</div>
          <div className="search-pill">1 Passenger</div>
          <button type="button" className="search-strip-btn" onClick={() => navigate("/")}>Edit Search</button>
          <div className="search-strip-note"><strong>{filteredAndSortedBuses.length} buses</strong> found for your route</div>
        </div>

        <div className="bus-layout">
          <aside className="filter-card">
            <div className="filter-head">
              <h3>Filters</h3>
              <button type="button">Clear All</button>
            </div>

            <div className="filter-block">
              <h4>Departure Time</h4>
              <div className="chip-row">
                <button 
                  type="button" 
                  className={`chip ${timeFilter === "Morning" ? "active" : ""}`}
                  onClick={() => setTimeFilter("Morning")}
                >
                  Morning
                </button>
                <button 
                  type="button" 
                  className={`chip ${timeFilter === "Afternoon" ? "active" : ""}`}
                  onClick={() => setTimeFilter("Afternoon")}
                >
                  Afternoon
                </button>
                <button 
                  type="button" 
                  className={`chip ${timeFilter === "Evening" ? "active" : ""}`}
                  onClick={() => setTimeFilter("Evening")}
                >
                  Evening
                </button>
              </div>
            </div>

            <div className="filter-block">
              <h4>Bus Company</h4>
              <label><input type="checkbox" defaultChecked /> Volcano Express</label>
              <label><input type="checkbox" defaultChecked /> Ritco Express</label>
              <label><input type="checkbox" /> Horizon Express</label>
              <label><input type="checkbox" /> Kigali Coach</label>
              <label><input type="checkbox" /> Stella Express</label>
            </div>

            <div className="filter-block">
              <h4>Price Range</h4>
              <div className="range-bar" />
              <div className="range-values">
                <span>2,000 RWF</span>
                <span>6,000 RWF</span>
              </div>
            </div>

            <div className="filter-block">
              <h4>Amenities</h4>
              <label><input type="checkbox" defaultChecked /> WiFi on Board</label>
              <label><input type="checkbox" defaultChecked /> Air Conditioning</label>
              <label><input type="checkbox" /> USB Charging</label>
              <label><input type="checkbox" /> Onboard Restroom</label>
            </div>

            <div className="travel-tip">
              <h5>Travel Tip</h5>
              <p>Booking early secures better seats. The 08:00 AM Volcano Express is the most popular bus on this route.</p>
            </div>
          </aside>

          <div className="results-panel">
            <div className="results-head">
              <div>
                <h2>Kigali → Huye</h2>
                <p>Tuesday, 15 July 2025 · 1 Passenger</p>
              </div>
              <div className="sort-wrap">
                <span>Sort by:</span>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                  <option>Departure Time</option>
                  <option>Lowest Price</option>
                  <option>Fastest</option>
                </select>
              </div>
            </div>

            {filteredAndSortedBuses.map((bus) => (
              <article key={bus.id} className="result-card">
                {bus.tag && <span className={`result-tag ${bus.tag === "Almost Full" ? "danger" : ""}`}>{bus.tag}</span>}
                <div className={`company-badge ${bus.color}`}>🚌</div>
                <div className="company-name">{bus.company}</div>
                <div className="time-col">
                  <strong>{bus.depart}</strong>
                  <span>AM · Kigali</span>
                </div>
                <div className="duration-col">
                  <span>{bus.duration}</span>
                  <small>Direct · No stops</small>
                </div>
                <div className="time-col">
                  <strong>{bus.arrive}</strong>
                  <span>PM · Huye</span>
                </div>
                <ul className="amenity-col">
                  <li>WiFi</li>
                  <li>AC</li>
                  <li>Charging</li>
                </ul>
                <div className="seat-col">
                  <span>Available</span>
                  <strong>{bus.seats}</strong>
                  <small>seats left</small>
                </div>
                <div className="price-col">
                  <span>Per person</span>
                  <strong>{bus.price}</strong>
                  <small>RWF</small>
                </div>
                <button type="button" onClick={() => handleSelectSeat(bus)}>Select Seat</button>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default BusBooking;
