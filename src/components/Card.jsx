const Card = ({ visible }) => {
    return (
        <div className={`card ${(visible) ? "Show" : "Hide"}`}>Card</div>
    )
}

export default Card