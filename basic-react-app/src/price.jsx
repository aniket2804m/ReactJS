export default function Price({oldPrice, newPrice}) {
    let oldstyles = {
        textDecorationLine: "line-through",
        color:"red",
    }
    let newstyles = {
        color:"green",
    }
    let styles ={
        backgroundColor: "#e0c367",
        height: "30px",
        borderBottomLeftRadius: "14px",
    }
    return (
        <div style={styles}>
            <span style={oldstyles}>{oldPrice}</span>
            &nbsp;&nbsp;&nbsp;
            <span style={newstyles}>{newPrice}</span>
        </div>
    )
}