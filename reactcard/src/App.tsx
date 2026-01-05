import MusicCard from './components/MusicCard';

const App = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center gap-6 p-8">
      
      <MusicCard 
        title="Symphony No. 9" 
        img="https://assets.classicfm.com/2021/48/beethoven-1638260921-editorial-long-form-1.jpg"
        composer="Ludwig van Beethoven" 
        year={1824}
        videoUrl='https://youtu.be/fzyO3fLV5O0?si=FHmxODeKgW4VzUDM'
      />
      
      <MusicCard 
        title="Clair de Lune"
        img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDAtcJFnFso6CFjMO28pR8I22LHojlLiywAwfeCmaLGHKISPoN4SVZA-Q15kQj4WTOOwhtiTWHdxljdbzF_-7ZXB8wUsVPVVffDPgRM40&s=10" 
        composer="Claude Debussy"
        year={1905} 
        videoUrl='https://youtu.be/BubaEmJg4so?si=eQDYQqygZBmljN4G'
      />
      
    </div>
  );
};

export default App;