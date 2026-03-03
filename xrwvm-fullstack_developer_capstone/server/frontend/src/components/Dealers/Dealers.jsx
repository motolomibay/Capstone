import React, { useState, useEffect } from 'react';
import "./Dealers.css";
import Header from '../Header/Header';

const Dealers = () => {
  const [dealersList, setDealersList] = useState([]);
  const [states, setStates] = useState([]);

  const dealer_url = "/djangoapp/get_dealers";

  const get_dealers = async (url) => {
    const res = await fetch(url, {
      method: "GET"
    });
    const retobj = await res.json();
    if (retobj.status === 200) {
      let all_dealers = retobj.dealers;
      let states_list = [];
      all_dealers.forEach((dealer) => {
        states_list.push(dealer.state);
      });
      setStates([...new Set(states_list)]);
      setDealersList(all_dealers);
    }
  };

  const filterDealers = async (state) => {
    let url = state === "All" ? dealer_url : dealer_url + "/" + state;
    const res = await fetch(url, {
      method: "GET"
    });
    const retobj = await res.json();
    if (retobj.status === 200) {
      setDealersList(retobj.dealers);
    }
  };

  let isLoggedIn = sessionStorage.getItem("username") != null && sessionStorage.getItem("username") !== "";

  useEffect(() => {
    get_dealers(dealer_url);
  }, []);

  return (
    <div>
      <Header />
      <div style={{ margin: "20px" }}>
        <h1 style={{ color: "#1a1a2e" }}>Dealerships</h1>

        <div style={{ marginBottom: "20px" }}>
          <label htmlFor="state-select" style={{ marginRight: "10px", fontWeight: "bold" }}>Filter by State: </label>
          <select
            id="state-select"
            onChange={(e) => filterDealers(e.target.value)}
            style={{ padding: "8px 15px", borderRadius: "8px", border: "1px solid #ddd" }}
          >
            <option value="All">All States</option>
            {states.map((state, index) => (
              <option key={index} value={state}>{state}</option>
            ))}
          </select>
        </div>

        <table className='table' style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr style={{ backgroundColor: "#1a1a2e", color: "white" }}>
              <th style={{ padding: "12px" }}>ID</th>
              <th style={{ padding: "12px" }}>Dealer Name</th>
              <th style={{ padding: "12px" }}>City</th>
              <th style={{ padding: "12px" }}>Address</th>
              <th style={{ padding: "12px" }}>Zip</th>
              <th style={{ padding: "12px" }}>State</th>
              {isLoggedIn && <th style={{ padding: "12px" }}>Review Dealer</th>}
            </tr>
          </thead>
          <tbody>
            {dealersList.map((dealer) => (
              <tr key={dealer.id} style={{ borderBottom: "1px solid #ddd" }}>
                <td style={{ padding: "12px" }}>{dealer.id}</td>
                <td style={{ padding: "12px" }}>
                  <a href={'/dealer/' + dealer.id} style={{ color: "#0f3460", textDecoration: "none", fontWeight: "bold" }}>
                    {dealer.full_name}
                  </a>
                </td>
                <td style={{ padding: "12px" }}>{dealer.city}</td>
                <td style={{ padding: "12px" }}>{dealer.address}</td>
                <td style={{ padding: "12px" }}>{dealer.zip}</td>
                <td style={{ padding: "12px" }}>{dealer.state}</td>
                {isLoggedIn && (
                  <td style={{ padding: "12px" }}>
                    <a href={'/postreview/' + dealer.id} style={{
                      backgroundColor: "#e94560",
                      color: "white",
                      padding: "6px 15px",
                      borderRadius: "20px",
                      textDecoration: "none",
                      fontSize: "0.9rem"
                    }}>
                      Write a Review
                    </a>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dealers;
