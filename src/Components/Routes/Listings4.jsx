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

const Listings4 = () => {
  const properties = [
    {
      image: modernDowntownLoft,
      title: 'Downtown Skyline Loft',
      price: '$740,000',
      location: '460 Urban Ave, Downtown San Antonio, TX'
    },
    {
      image: galaxyEyes,
      title: 'Galaxy Heights Penthouse',
      price: '$1,020,000',
      location: '324 Starlight Blvd, San Antonio Heights, TX'
    },
    {
      image: lacy,
      title: 'Lacy Luxury Manor',
      price: '$1,520,000',
      location: '657 Lacy Lane, West San Antonio, TX'
    },
    {
      image: monaky,
      title: 'Monaky Summit Retreat',
      price: '$2,300,000',
      location: '990 Royal Crest Dr, San Antonio Hills, TX'
    },
    {
      image: shalli,
      title: 'Shalli Starlight Villa',
      price: '$780,000',
      location: '150 Hillview Rd, San Antonio Suburbs, TX'
    },
    {
      image: amigo,
      title: 'Amigo Sunset Residence',
      price: '$470,000',
      location: '261 Friendship Way, East San Antonio, TX'
    },
    {
      image: backgroundD,
      title: 'Cosmic Panorama Home',
      price: '$960,000',
      location: '372 Scenic Overlook, San Antonio Panorama, TX'
    },
    {
      image: background2,
      title: 'Starry Lake Villa',
      price: '$1,750,000',
      location: '744 Vista Point, San Antonio Lake, TX'
    },
    {
      image: cozyFamilyHome,
      title: 'Cozy Star Home',
      price: '$400,000',
      location: '126 Maple Street, San Antonio, TX'
    },
    {
      image: spaciousSuburbanVilla,
      title: 'Spacious Star Villa',
      price: '$570,000',
      location: '792 Oak Drive, San Antonio, TX'
    },
    {
      image: lakesideLuxuryHome,
      title: 'Lake Star Luxury',
      price: '$910,000',
      location: 'Lake Side North, San Antonio, TX'
    },
    {
      image: paradiseValleyMansion,
      title: 'Paradise Star Mansion',
      price: '$1,350,000',
      location: 'Paradize Valley North, San Antonio, TX'
    }
  ];

  return (
    <section className="property-list">
      <div className="container">
        <h2>San Antonio Listings</h2>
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

export default Listings4;
