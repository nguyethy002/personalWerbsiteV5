import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="not-found">
    <h1>You wandered off the map</h1>
    <p>There's no page here.</p>
    <Link to="/">Back to the Tea House</Link>
  </div>
);

export default NotFound;
