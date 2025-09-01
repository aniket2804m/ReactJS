import { useState } from 'react';

export default function LikeButton() {
    let [isLiked, setIsLicked] = useState(false);
    let [clicks, setClicks] = useState(0);
    let [count, setCount] = useState(0);

    let toggleLike = () => {
        setIsLicked(!isLiked);
        setClicks(clicks+1);
        setCount(count+1);
    };

    let likeStyle = {
        color : "red"
    };
    return(
        <div>
            <p>Count = {count}</p>
            <p>Clicks = {clicks}</p>
            <p onClick={toggleLike}>
                {isLiked ? (
                    <i className="fa-solid fa-heart" style={likeStyle}></i>
                ) : (
                    <i className="fa-regular fa-heart"></i>
                )
                }
                </p>
        </div>
    );
}