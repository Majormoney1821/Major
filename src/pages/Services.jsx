
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import Nav from '../components/Nav';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import WhatWeOffer from '../components/WhatWeOffer';
import GetQuoteToday from '../components/GetQuoteToday';

function Services() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash === '#our-services') {
      setTimeout(() => {
        document.getElementById('our-services')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 100);
    }
  }, [location]);

  return (
    <>
      <Nav />
      <Hero />
      <WhatWeOffer />
      <GetQuoteToday />
      <Footer />
    </>
  );
}

export default Services;
