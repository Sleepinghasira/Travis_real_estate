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
// Container class used via className="container" in JSX

const Listings3 = () => {
  const properties = [
    {
      image: spaciousSuburbanVilla,
      title: 'Luxury Suburban Estate',
      price: '$550,000',
      location: '791 Oak Drive, Dallas, TX'
    },
    {
      image: lakesideLuxuryHome,
      title: 'Lakefront Paradise',
      price: '$880,000',
      location: 'Lake Side West, Dallas, TX'
    },
    {
      image: paradiseValleyMansion,
      title: 'Valley Grand Mansion',
      price: '$1,300,000',
      location: 'Paradize Valley West, Dallas, TX'
    },
    {
      image: modernDowntownLoft,
      title: 'Urban Loft Elite',
      price: '$710,000',
      location: '458 Urban Ave, Downtown Dallas, TX'
    },
    {
      image: galaxyEyes,
      title: 'Stellar View Penthouse',
      price: '$980,000',
      location: '323 Starlight Blvd, Dallas Heights, TX'
    },
    {
      image: lacy,
      title: 'Lacy Lakeside',
      price: '$1,480,000',
      location: '656 Lacy Lane, West Dallas, TX'
    },
    {
      image: monaky,
      title: 'Monaky Hills Retreat',
      price: '$2,200,000',
      location: '989 Royal Crest Dr, Dallas Hills, TX'
    },
    {
      image: shalli,
      title: 'Shalli Sky Villa',
      price: '$750,000',
      location: '149 Hillview Rd, Dallas Suburbs, TX'
    },
    {
      image: amigo,
      title: 'Amigo Modern',
      price: '$440,000',
      location: '260 Friendship Way, East Dallas, TX'
    },
    {
      image: backgroundD,
      title: 'Panorama View',
      price: '$920,000',
      location: '371 Scenic Overlook, Dallas Panorama, TX'
    },
    {
      image: background2,
      title: 'Dallas Lake Elite',
      price: '$1,700,000',
      location: '743 Vista Point, White Rock Lake, TX'
    },
    {
      image: cozyFamilyHome,
      title: 'Cozy Updated Home',
      price: '$380,000',
      location: '125 Maple Street, Dallas, TX'
    }
  ];

  return (
    <section className="property-list">
      <div className="container">
        <h2>Dallas Listings</h2>
        <div className="property-grid">
          {properties.map((property, index) => (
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

export default Listings3;
