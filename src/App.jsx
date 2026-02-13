import React from "react";
import {SearchBar} from "./searchBar.jsx";
import './index.css';

const business = {
  imageSrc: '/src/assets/images./pizza.jpg',
  name: 'Pizza Palace',
  address: '123 Main St',
  city: 'New York',
  state: 'NY',
  zipCode: '10001',
  category: 'Italian',
  rating: 4.5,
  reviewCount: 150
};

const business2 = {
  imageSrc: '/src/assets/images./Pasta-Puttanesca-with-Shrimp-2.jpg',
  name: 'Pasta Party',
  address: '321 Main St',
  city: 'New hampshire',
  state: 'Nh',
  zipCode: '99919',
  category: 'Italian',
  rating: 4.9,
  reviewCount: 1986
};

const businesses = [business, business, business2, business2];

function Business({ business }) {
  return (
    <div className="Business">
      <div className="Business-image">
        <img width="100" height="225" src={business.imageSrc} alt={business.name} />
      </div>

      <h2>{business.name}</h2>

      <div className="Business-info">
        <div className="Business-address">
          <p>{business.address}</p>
          <p>
            {business.city}, {business.state} {business.zipCode}
          </p>
        </div>

        <div className="Business-reviews">
          <h3>{business.category}</h3>
          <h3 className="rating">{business.rating} stars</h3>
          <p>{business.reviewCount} reviews</p>
        </div>
      </div>
    </div>
  );
}

function BusinessList({ businesses }) {
    return (
        <div className='BusinessList'>
            {businesses.map((b, index) => (
                <Business key={index} business={b} />
            ))}
        </div>
    )
}

export function App() {
  return (
    <div>
      <header>
        <div className="App-header">
        <h1>Ravenous</h1>
        <SearchBar />
        </div>
      </header>
      <div className="App">
        <BusinessList businesses={businesses} />
      </div>
    </div>
  );
}