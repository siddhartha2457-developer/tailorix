import React from 'react';
import './FloatingPriceTag.css';
import TagIcon  from '../assets/icons/tag.svg'; // update path to your SVG

const FloatingPriceTag = () => {
  return (
    <div className="floating-price-tag">
      <img src={TagIcon} className="tag-icon" />
      <span className="tag-text">Prices include Pickup & Delivery</span>
    </div>
  );
};

export default FloatingPriceTag;
