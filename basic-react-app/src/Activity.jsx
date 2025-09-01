import './Product.css';
import Price from './price';

function Activity({ title, idx}) {
    let oldprices = ["12,899", "11,239", "1,455", "899"];
    let newprices = ["8,999", "9,123", "855", "299"];
    let description = [
        ["8,000 DPI", "5 Progrrabales"],
        [ "intuitive Surface", "good pencil" ],
        [ "designed by ipad", "phone sim"],
        [ "wireless", "wireles mouse" ],
    ];
    return (
        <div className='product'>
            <h3>{title}</h3>
            <p>{description[idx][0]}</p>
            <p>{description[idx][1]}</p>
        <Price oldPrice={oldprices[idx]} newPrice={newprices [idx]}/>
        </div>
    )
}

export default Activity;