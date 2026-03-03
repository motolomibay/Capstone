import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import "./Dealers.css";
import Header from '../Header/Header';

const Dealer = () => {
  const [dealer, setDealer] = useState({});
  const [reviews, setReviews] = useState([]);
  const [unreviewed, setUnreviewed] = useState(false);

  let { id } = useParams();

  const root_url = window.location.origin;
  const dealer_url = root_url + "/djangoapp/get_dealer/" + id;
  const reviews_url = root_url + "/djangoapp/reviews/dealer/" + id;
  const post_review_url = root_url + "/postreview/" + id;

  const get_dealer = async () => {
    const res = await fetch(dealer_url, {
      method: "GET"
    });
    const retobj = await res.json();
    if (retobj.status === 200) {
      let dealer_data = retobj.dealer;
      if (dealer_data.length > 0) {
        setDealer(dealer_data[0]);
      }
    }
  };

  const get_reviews = async () => {
    const res = await fetch(reviews_url, {
      method: "GET"
    });
    const retobj = await res.json();
    if (retobj.status === 200) {
      if (retobj.reviews.length > 0) {
        setReviews(retobj.reviews);
      } else {
        setUnreviewed(true);
      }
    }
  };

  const spikeColor = (sentiment) => {
    if (sentiment === "positive") return "#28a745";
    if (sentiment === "negative") return "#dc3545";
    return "#ffc107";
  };

  let isLoggedIn = sessionStorage.getItem("username") != null && sessionStorage.getItem("username") !== "";

  useEffect(() => {
    get_dealer();
    get_reviews();
  }, []);

  return (
    <div>
      <Header />
      <div style={{ margin: "20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <div>
            <h1 style={{ color: "#1a1a2e" }}>{dealer.full_name}</h1>
            <p style={{ color: "#666" }}>
              {dealer.city}, {dealer.state} | {dealer.address} | Zip: {dealer.zip}
            </p>
          </div>
          {isLoggedIn && (
            <a href={post_review_url} style={{
              backgroundColor: "#e94560",
              color: "white",
              padding: "10px 25px",
              borderRadius: "25px",
              textDecoration: "none",
              fontWeight: "bold"
            }}>
              Write a Review
            </a>
          )}
        </div>

        <hr />

        <h2 style={{ color: "#1a1a2e", marginBottom: "20px" }}>Reviews</h2>

        {unreviewed ? (
          <p style={{ color: "#666", fontStyle: "italic" }}>No reviews yet for this dealer. Be the first to write one!</p>
        ) : (
          <div>
            {reviews.map((review) => (
              <div key={review.id} style={{
                backgroundColor: "white",
                padding: "20px",
                borderRadius: "10px",
                boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
                marginBottom: "15px",
                borderLeft: `4px solid ${spikeColor(review.sentiment)}`
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <strong style={{ fontSize: "1.1rem" }}>{review.name}</strong>
                  <span style={{
                    backgroundColor: spikeColor(review.sentiment),
                    color: "white",
                    padding: "4px 12px",
                    borderRadius: "15px",
                    fontSize: "0.85rem",
                    fontWeight: "bold"
                  }}>
                    {review.sentiment}
                  </span>
                </div>
                <p style={{ margin: "10px 0", color: "#333" }}>"{review.review}"</p>
                <div style={{ color: "#888", fontSize: "0.9rem" }}>
                  {review.car_make} {review.car_model} ({review.car_year}) | Purchased: {review.purchase_date}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dealer;
