import "./Product.css";

function Product({title, price=1 , features, feature  }) {
    let isDiscounted = price > 30000 ? "Discount of 5%" : "";  // Conditional Rendering
    let styles = {backgroundColor: "yellow"}               // Dynamic Component Styling
    return (
        <div className="product" style={styles}>
            <h3>{title}</h3>
            <h5>Price : {price} </h5>
            <p>Fetaure : {features} </p>
            <p> {feature} </p>
            <p>{isDiscounted}</p>

      
            
        </div>
    );
}

export default Product;