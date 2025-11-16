import "./styles/index.css";

import "./styles/App.css";
import Header from "./Components/Header.js";
import SectionOne from "./Components/SectionOne.js"
import SectionTwo from "./Components/SectionTwo.js"
import Footer from "./Components/Footer.js";

function App() {
  return (
    <div className="App">
      <Header />
      <SectionOne />
      <SectionTwo />
      <Footer />
    </div>
  );
}

export default App;
