import react from 'react';
import Header from './components/header.jsx';
import Speakers from './components/speakers.jsx';
import CallToAction from './components/callToAction.jsx';
import Footer from './components/footer.jsx';

function App() {
  return (
    <div
      
      style={{
        fontFamily: 'Arial, sans-serif',
        margin: '0',
        padding: '0',
        boxSizing: 'border-box',
        }}
    >
      <Header />
      <Speakers />
      <CallToAction />
      <Footer />
    </div>
  );
}

export default App;