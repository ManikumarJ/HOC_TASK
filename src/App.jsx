import Card from "./components/Card";
import withToggle from "./hoc/withToggle";

const App = () => {
  const CardWithToggle = withToggle(Card);

  return (
    <div className="p-4">
      <CardWithToggle title="Card 1" content="This is the first card." />
      <CardWithToggle title="Card 2" content="This is the second card." />
      <CardWithToggle title="Card 3" content="This is the third card." />
    </div>
  );
};

export default App;
