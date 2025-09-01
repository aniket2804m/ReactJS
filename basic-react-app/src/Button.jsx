function doSomething() {
    console.log("button was clicked");
}

function printBye() {
    console.log("Bye!");
}

function handleDBLClick() {
    console.log("you double clicked");
}

export default function Button() {
    return (
        <div>
            {/* Click Event */}
            <button onClick={doSomething}>Click me!</button>
            <p onClick={printBye}>THis is parah is for event demo</p>

            {/* Non-Click Event */}
            <p onMouseOver={printBye}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi quidem, officiis laboriosam ad dignissimos id, et iste incidunt, repudiandae ut ab voluptates earum impedit dolor! Pariatur ad quis distinctio fugit!</p>

            {/* doubleClick Event */}
            <button onDoubleClick={handleDBLClick}>double click me</button>
        </div>
    )
}