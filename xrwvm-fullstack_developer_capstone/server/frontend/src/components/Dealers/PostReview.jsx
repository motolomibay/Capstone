import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import "./Dealers.css";
import Header from '../Header/Header';

const PostReview = () => {
  const [dealer, setDealer] = useState({});
  const [review, setReview] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [date, setDate] = useState("");
  const [carmodels, setCarmodels] = useState([]);

  let { id } = useParams();
  const root_url = window.location.origin;
  const dealer_url = root_url + "/djangoapp/get_dealer/" + id;
  const review_url = root_url + "/djangoapp/add_review";
  const cars_url = root_url + "/djangoapp/get_cars";

  const get_dealer = async () => {
    const res = await fetch(dealer_url, { method: "GET" });
    const retobj = await res.json();
    if (retobj.status === 200) {
      let dealer_data = retobj.dealer;
      if (dealer_data.length > 0) {
        setDealer(dealer_data[0]);
      }
    }
  };

  const get_cars = async () => {
    const res = await fetch(cars_url, { method: "GET" });
    const retobj = await res.json();
    setCarmodels(retobj.CarModels);
  };

  const postReview = async () => {
    let name = sessionStorage.getItem("username") + "";
    if (name === "null" || name === "") {
      alert("Please login first to post a review.");
      return;
    }

    let make_model = model.split(" ");
    let make = make_model.length > 1 ? make_model[0] : "";
    let carmodel = make_model.length > 1 ? make_model.slice(1).join(" ") : model;

    let jsoninput = JSON.stringify({
      "name": name,
      "dealership": id,
      "review": review,
      "purchase": true,
      "purchase_date": date,
      "car_make": make,
      "car_model": carmodel,
      "car_year": year
    });

    const res = await fetch(review_url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: jsoninput
    });

    const json = await res.json();
    if (json.status === 200) {
      window.location.href = window.location.origin + "/dealer/" + id;
    }
  };

  useEffect(() => {
    get_dealer();
    get_cars();
  }, []);

  return (
    <div>
      <Header />
      <div style={{ margin: "20px auto", maxWidth: "700px" }}>
        <h1 style={{ color: "#1a1a2e" }}>Post Review for {dealer.full_name}</h1>
        <p style={{ color: "#666" }}>{dealer.city}, {dealer.state}</p>
        <hr />

        <div style={{
          backgroundColor: "white",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
        }}>
          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Your Review:</label>
            <textarea
              rows="5"
              style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #ddd", resize: "vertical" }}
              placeholder="Write your review here..."
              onChange={(e) => setReview(e.target.value)}
            ></textarea>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Purchase Date:</label>
            <input
              type="date"
              style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #ddd" }}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Car Make & Model:</label>
            <select
              style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #ddd" }}
              onChange={(e) => setModel(e.target.value)}
            >
              <option value="">Select Car Make & Model</option>
              {carmodels.map((carmodel, index) => (
                <option key={index} value={carmodel.CarMake + " " + carmodel.CarModel}>
                  {carmodel.CarMake} - {carmodel.CarModel}
                </option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "block", marginBottom: "5px", fontWeight: "bold" }}>Car Year:</label>
            <input
              type="number"
              min="2015"
              max="2025"
              style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #ddd" }}
              placeholder="Enter car year"
              onChange={(e) => setYear(e.target.value)}
            />
          </div>

          <button
            onClick={postReview}
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: "#e94560",
              color: "white",
              border: "none",
              borderRadius: "25px",
              fontSize: "1.1rem",
              cursor: "pointer",
              fontWeight: "bold"
            }}
          >
            Post Review
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostReview;
