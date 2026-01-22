import { useState } from "react";

const Card = ({ title, content }) => {
  const [isVisible, setIsVisible] = useState(true);

  const toggle = () => setIsVisible(!isVisible);

  return (
    <div className="p-4 border m-2">
      <h3>{title}</h3>
      <button onClick={toggle} className="bg-blue-500 text-white p-2 rounded my-2">
        Toggle
      </button>
      {isVisible && <p>{content}</p>}
    </div>
  );
};

export default Card;
