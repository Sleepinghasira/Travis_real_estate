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

const Listings2 = () => {
  const properties = [
    {
      image: cozyFamilyHome,
      title: 'Cozy Family Home',
      price: '$360,000',
      location: '124 Maple Street, Houston, TX'
    },
    {
      image: spaciousSuburbanVilla,
      title: 'Spacious Suburban Villa',
      price: '$530,000',
      location: '790 Oak Drive, Houston, TX'
    },
    {
      image: lakesideLuxuryHome,
      title: 'Lake Side Luxury Home',
      price: '$860,000',
      location: 'Lake Side East, Houston, TX'
    },
    {
      image: paradiseValleyMansion,
      title: 'Paradise Valley Mansion',
      price: '$1,250,000',
      location: 'Paradize Valley East, Houston, TX'
    },
    {
      image: modernDowntownLoft,
      title: 'Modern Downtown Loft',
      price: '$690,000',
      location: '457 Urban Ave, Downtown Houston, TX'
    },
    {
      image: galaxyEyes,
      title: 'Contemporary Galaxy View Condo',
      price: '$960,000',
      location: '322 Starlight Blvd, Houston Heights, TX'
    },
    {
      image: lacy,
      title: 'Elegant Lacy Estate',
      price: '$1,460,000',
      location: '655 Lacy Lane, West Houston, TX'
    },
    {
      image: monaky,
      title: 'Monaky Luxury Retreat',
      price: '$2,150,000',
      location: '988 Royal Crest Dr, Houston Hills, TX'
    },
    {
      image: shalli,
      title: 'Shalli Modern Villa',
      price: '$730,000',
      location: '148 Hillview Rd, Houston Suburbs, TX'
    },
    {
      image: amigo,
      title: 'Amigo Friendly Residence',
      price: '$420,000',
      location: '259 Friendship Way, East Houston, TX'
    },
    {
      image: backgroundD,
      title: 'Premium Background View Home',
      price: '$900,000',
      location: '370 Scenic Overlook, Houston Panorama, TX'
    },
    {
      image: background2,
      title: 'Elite Scenic Villa',
      price: '$1,680,000',
      location: '742 Vista Point, Houston Lake, TX'
    }
  ];

  return (
    <section className="property-list">
      <div className="container">
        <h2>Houston Listings</h2>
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

export default Listings2;
