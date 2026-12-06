import "../../styles/home/Home.sass";

const Home = () => {
  return (
    <div className="home-container">
      <div className="home">
        <div className="content">
          <div className="name type-writer">
            <h1>Hello, I'm</h1>
            <h1>Tea Nguyen.</h1>
          </div>
          <h2>Software engineer by trade, biophile at heart.</h2>
          <p>When I'm not writing code, I'm playing guitar, wandering outdoors or making art.</p>
          <iframe
            width="320"
            height="180"
            src="https://www.youtube.com/embed/tBSthP5LTZU?autoplay=1&mute=1"
            title="Always With Me - Spirited Away"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ display: "block", margin: "32px auto" }}
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
