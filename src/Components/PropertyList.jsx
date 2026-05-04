import PropertyCard from './PropertyCard';
import cozyFamilyHome from '../assets/image/Cozy Family Home.jpg';
import spaciousSuburbanVilla from '../assets/image/Spacious Suburban Villa.jpg';
import lakesideLuxuryHome from '../assets/image/lakesideluxuryhome.jpg';
import paradiseValleyMansion from '../assets/image/paradisevalleymansion.jpg';
import modernDowntownLoft from '../assets/image/Modern Downtown Loft.jpg';
import galaxyEyes from '../assets/image/Galaxyeyes.jpg';
import lacy from '../assets/image/lacy.jpg';
import monaky from '../assets/image/monaky.webp';
import shalli from '../assets/image/shalli.jpg';
import amigo from '../assets/image/amigo.jpg';
import backgroundD from '../assets/image/backgroundd.jpg';
import background2 from '../assets/image/background 2.jpg';

const PropertyList = () => {
  const properties = [
    {
      image: monaky,
      title: 'Cozy Family Home',
      price: '$350,000',
      location: '123 Maple Street, Austin, TX'
    },
    {
      image: background2,
      title: 'Spacious Suburban Villa',
      price: '$520,000',
      location: '789 Oak Drive, Austin, TX'
    },
    {
      image: lacy,
      title: 'Lake Side Luxury Home',
      price: '$850,000',
      location: 'Lake Side, Austin, TX'
    },
    {
      image: galaxyEyes,
      title: 'Paradise Valley Mansion',
      price: '$1,200,000',
      location: 'Paradize Valley, Austin, TX'
    },
    {
      image: amigo,
      title: 'Modern Downtown Loft',
      price: '$680,000',
      location: '456 Urban Ave, Downtown Austin, TX'
    },
    {
      image: shalli,
      title: 'Contemporary Galaxy View Condo',
      price: '$950,000',
      location: '321 Starlight Blvd, Austin Heights, TX'
    },
    {
      image: modernDowntownLoft,
      title: 'Elegant Lacy Estate',
      price: '$1,450,000',
      location: '654 Lacy Lane, Westlake, TX'
    },
    {
      image: backgroundD,
      title: 'Monaky Luxury Retreat',
      price: '$2,100,000',
      location: '987 Royal Crest Dr, Austin Hills, TX'
    },
    {
      image: paradiseValleyMansion,
      title: 'Shalli Modern Villa',
      price: '$720,000',
      location: '147 Hillview Rd, Austin Suburbs, TX'
    },
    {
      image: lakesideLuxuryHome,
      title: 'Amigo Friendly Residence',
      price: '$410,000',
      location: '258 Friendship Way, East Austin, TX'
    },
    {
      image: spaciousSuburbanVilla,
      title: 'Premium Background View Home',
      price: '$890,000',
      location: '369 Scenic Overlook, Austin Panorama, TX'
    },
    {
      image: cozyFamilyHome,
      title: 'Elite Scenic Villa',
      price: '$1,650,000',
      location: '741 Vista Point, Lake Travis, TX'
    }
  ];


  return (
    <section className="property-list">
      <div className="container">
        <h2>Featured Listings</h2>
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

export default PropertyList;

