import Activity from './Activity.jsx';
import './Product.css';

function ActivityTab() {
  let styles = {
    display: "flex", 
    flexwrap: "wrap",
  };

    return (
        <div style={styles}>
          <Activity title="logitech" idx={0}  />
          <Activity title="Apple penccil" idx={1} />
          <Activity title="zebronic" idx={2} />
          <Activity title="pentrones"idx={3} />
        </div>
    )
}

export default ActivityTab;