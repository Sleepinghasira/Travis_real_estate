import { useState } from 'react';
import PropertyCard from '../PropertyCard';
import cozyFamilyHome from '../../assets/image/Cozy Family Home.jpg';
import spaciousSuburbanVilla from '../../assets/image/Spacious Suburban Villa.jpg';
import lakesideLuxuryHome from '../../assets/image/lakesideluxuryhome.jpg';
import paradiseValleyMansion from '../../assets/image/paradisevalleymansion.jpg';
import modernDowntownLoft from '../../assets/image/Modern Downtown Loft.jpg';
import galaxyEyes from '../../assets/image/Galaxyeyes.jpg';
import lacy from '../../assets/image/lacy.jpg';
import monaky from '../../assets/image/monaky.webp';
import shalli from '../../assets/image/shalli.jpg';
import amigo from '../../assets/image/amigo.jpg';
import backgroundD from '../../assets/image/backgroundd.jpg';
import background2 from '../../assets/image/background 2.jpg';

const Listings = () => {
  const [activeArea, setActiveArea] = useState('Austin');

  const areas = ['Austin', 'Houston', 'Dallas', 'San Antonio'];

  const allProperties = [
    // Austin
    { image: shalli, title: 'Shalli Modern Villa', price: '$720,000', location: '147 Hillview Rd, Austin Suburbs, TX', area: 'Austin' },
    { image: amigo, title: 'Amigo Friendly Residence', price: '$410,000', location: '258 Friendship Way, East Austin, TX', area: 'Austin' },
    { image: modernDowntownLoft, title: 'Modern Downtown Loft', price: '$680,000', location: '456 Urban Ave, Downtown Austin, TX', area: 'Austin' },
    { image: lakesideLuxuryHome, title: 'Lake Side Luxury Home', price: '$850,000', location: 'Lake Side, Austin, TX', area: 'Austin' },
    { image: galaxyEyes, title: 'Contemporary Galaxy View Condo', price: '$950,000', location: '321 Starlight Blvd, Austin Heights, TX', area: 'Austin' },
    { image: spaciousSuburbanVilla, title: 'Spacious Suburban Villa', price: '$520,000', location: '789 Oak Drive, Austin, TX', area: 'Austin' },
    { image: paradiseValleyMansion, title: 'Paradise Valley Mansion', price: '$1,200,000', location: 'Paradize Valley, Austin, TX', area: 'Austin' },
    { image: backgroundD, title: 'Premium Background View Home', price: '$890,000', location: '369 Scenic Overlook, Austin Panorama, TX', area: 'Austin' },
    { image: background2, title: 'Elite Scenic Villa', price: '$1,650,000', location: '741 Vista Point, Lake Travis, TX', area: 'Austin' },
    { image: cozyFamilyHome, title: 'Cozy Family Home', price: '$350,000', location: '123 Maple Street, Austin, TX', area: 'Austin' },
    { image: lacy, title: 'Elegant Lacy Estate', price: '$1,450,000', location: '654 Lacy Lane, Westlake, TX', area: 'Austin' },
    { image: monaky, title: 'Monaky Luxury Retreat', price: '$2,100,000', location: '987 Royal Crest Dr, Austin Hills, TX', area: 'Austin' },
    // Houston
    { image: backgroundD, title: 'Premium Background View Home', price: '$900,000', location: '370 Scenic Overlook, Houston Panorama, TX', area: 'Houston' },
    { image: background2, title: 'Elite Scenic Villa', price: '$1,680,000', location: '742 Vista Point, Houston Lake, TX', area: 'Houston' },
    { image: galaxyEyes, title: 'Contemporary Galaxy View Condo', price: '$960,000', location: '322 Starlight Blvd, Houston Heights, TX', area: 'Houston' },
    { image: lacy, title: 'Elegant Lacy Estate', price: '$1,460,000', location: '655 Lacy Lane, West Houston, TX', area: 'Houston' },
    { image: cozyFamilyHome, title: 'Cozy Family Home', price: '$360,000', location: '124 Maple Street, Houston, TX', area: 'Houston' },
    { image: spaciousSuburbanVilla, title: 'Spacious Suburban Villa', price: '$530,000', location: '790 Oak Drive, Houston, TX', area: 'Houston' },
    { image: lakesideLuxuryHome, title: 'Lake Side Luxury Home', price: '$860,000', location: 'Lake Side East, Houston, TX', area: 'Houston' },
    { image: paradiseValleyMansion, title: 'Paradise Valley Mansion', price: '$1,250,000', location: 'Paradize Valley East, Houston, TX', area: 'Houston' },
    { image: modernDowntownLoft, title: 'Modern Downtown Loft', price: '$690,000', location: '457 Urban Ave, Downtown Houston, TX', area: 'Houston' },
    { image: monaky, title: 'Monaky Luxury Retreat', price: '$2,150,000', location: '988 Royal Crest Dr, Houston Hills, TX', area: 'Houston' },
    { image: shalli, title: 'Shalli Modern Villa', price: '$730,000', location: '148 Hillview Rd, Houston Suburbs, TX', area: 'Houston' },
    { image: amigo, title: 'Amigo Friendly Residence', price: '$420,000', location: '259 Friendship Way, East Houston, TX', area: 'Houston' },
    // Dallas
    { image: spaciousSuburbanVilla, title: 'Luxury Suburban Estate', price: '$550,000', location: '791 Oak Drive, Dallas, TX', area: 'Dallas' },
    { image: lakesideLuxuryHome, title: 'Lakefront Paradise', price: '$880,000', location: 'Lake Side West, Dallas, TX', area: 'Dallas' },
    { image: paradiseValleyMansion, title: 'Valley Grand Mansion', price: '$1,300,000', location: 'Paradize Valley West, Dallas, TX', area: 'Dallas' },
    { image: modernDowntownLoft, title: 'Urban Loft Elite', price: '$710,000', location: '458 Urban Ave, Downtown Dallas, TX', area: 'Dallas' },
    { image: backgroundD, title: 'Panorama View', price: '$920,000', location: '371 Scenic Overlook, Dallas Panorama, TX', area: 'Dallas' },
    { image: background2, title: 'Dallas Lake Elite', price: '$1,700,000', location: '743 Vista Point, White Rock Lake, TX', area: 'Dallas' },
    { image: galaxyEyes, title: 'Stellar View Penthouse', price: '$980,000', location: '323 Starlight Blvd, Dallas Heights, TX', area: 'Dallas' },
    { image: lacy, title: 'Lacy Lakeside', price: '$1,480,000', location: '656 Lacy Lane, West Dallas, TX', area: 'Dallas' },
    { image: monaky, title: 'Monaky Hills Retreat', price: '$2,200,000', location: '989 Royal Crest Dr, Dallas Hills, TX', area: 'Dallas' },
    { image: shalli, title: 'Shalli Sky Villa', price: '$750,000', location: '149 Hillview Rd, Dallas Suburbs, TX', area: 'Dallas' },
    { image: amigo, title: 'Amigo Modern', price: '$440,000', location: '260 Friendship Way, East Dallas, TX', area: 'Dallas' },
    { image: cozyFamilyHome, title: 'Cozy Updated Home', price: '$380,000', location: '125 Maple Street, Dallas, TX', area: 'Dallas' },
    // San Antonio
    { image: backgroundD, title: 'Cosmic Panorama Home', price: '$960,000', location: '372 Scenic Overlook, San Antonio Panorama, TX', area: 'San Antonio' },
    { image: modernDowntownLoft, title: 'Downtown Skyline Loft', price: '$740,000', location: '460 Urban Ave, Downtown San Antonio, TX', area: 'San Antonio' },
    { image: monaky, title: 'Monaky Summit Retreat', price: '$2,300,000', location: '990 Royal Crest Dr, San Antonio Hills, TX', area: 'San Antonio' },
    { image: shalli, title: 'Shalli Starlight Villa', price: '$780,000', location: '150 Hillview Rd, San Antonio Suburbs, TX', area: 'San Antonio' },
    { image: amigo, title: 'Amigo Sunset Residence', price: '$470,000', location: '261 Friendship Way, East San Antonio, TX', area: 'San Antonio' },
    { image: background2, title: 'Starry Lake Villa', price: '$1,750,000', location: '744 Vista Point, San Antonio Lake, TX', area: 'San Antonio' },
    { image: cozyFamilyHome, title: 'Cozy Star Home', price: '$400,000', location: '126 Maple Street, San Antonio, TX', area: 'San Antonio' },
    { image: lacy, title: 'Lacy Luxury Manor', price: '$1,520,000', location: '657 Lacy Lane, West San Antonio, TX', area: 'San Antonio' },
    { image: spaciousSuburbanVilla, title: 'Spacious Star Villa', price: '$570,000', location: '792 Oak Drive, San Antonio, TX', area: 'San Antonio' },
    { image: galaxyEyes, title: 'Galaxy Heights Penthouse', price: '$1,020,000', location: '324 Starlight Blvd, San Antonio Heights, TX', area: 'San Antonio' },
    { image: lakesideLuxuryHome, title: 'Lake Star Luxury', price: '$910,000', location: 'Lake Side North, San Antonio, TX', area: 'San Antonio' },
    { image: paradiseValleyMansion, title: 'Paradise Star Mansion', price: '$1,350,000', location: 'Paradize Valley North, San Antonio, TX', area: 'San Antonio' }
  ];

  const filteredProperties = allProperties.filter(p => p.area === activeArea);

  return (
    <section className="property-list">
      <div className="container">
        <h2>{activeArea} Listings</h2>
        <div className="area-toggle-buttons">
          {areas.map(area => (
            <button
              key={area}
              className={`area-button ${activeArea === area ? 'active' : ''}`}
              onClick={() => setActiveArea(area)}
            >
              {area}
            </button>
          ))}
        </div>
        <div className="property-grid">
          {filteredProperties.map((property, index) => (
            <PropertyCard
              key={index}
              image={property.image}
              title={property.title}
              price={property.price}
              location={property.location}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Listings;