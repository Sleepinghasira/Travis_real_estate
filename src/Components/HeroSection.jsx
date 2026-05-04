import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <section className="hero">
      <h1>Find Your Dream Home</h1>
      <p>Trusted real estate services for buyers and sellers.</p>
      <Link to="/listings" className="hero-button">View Listings</Link>
    </section>
  );
};

export default HeroSection;

