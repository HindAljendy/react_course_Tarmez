const MyFirstComponent = () => {

    /* استخدام  متغير */
    const x = 10;

    /* استخدام  تابع */
    function sayHi() {
        return "Hi Everyone";
    }

    /*   obj استخدام  */
    const person = {
        name: "Ali",
        age: 25
    }

    /* تنسيق سطري */
    const elmStyle = {
        backgroundColor: "red",
        color: "white",
        fontSize: "25px",
        maxWidth: "fit-content"
    }

    return (
        <div className={"MyFirstComponent"}>
            <h1 style={elmStyle}> MyFirstComponent :</h1>
            <h2>Hello ,,{sayHi()}</h2>

            {/* Use Ternary Operator : */}
            <h3 style={person.name === 'Ali' ? { color: "red" } : { color: "green" }}>{person.name}</h3>
            <h3 className={person.age === 25 ? 'ColorOrange' : 'ColorGreen'}>{person.age}</h3>
            <p> X : {x + 2}</p>
            <button
                style={{
                    backgroundColor: "gray",
                    color: "white",
                    fontSize: "25px",
                    border: "none"
                }}>ClickMe
            </button>
        </div>
    )
}

export default MyFirstComponent