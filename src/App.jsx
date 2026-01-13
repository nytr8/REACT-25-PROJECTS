import Accordion from "./components/Accordion";
import RandomColorGen from "./components/RandomColorGen";
import StarRating from "./components/StarRating";

const App = () => {
  return (
    <div>
      <Accordion />
      <RandomColorGen />
      <StarRating noOfStars={10} />
    </div>
  );
};

export default App;
