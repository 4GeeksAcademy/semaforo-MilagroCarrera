import React, { useState } from "react"


const TrafficLight = () => {

    const [selected, setSelected] = useState("red")

    const changeColor = (color) => {
        setSelected(color)

    }


    return (
        <main>
            <div className="p-box"></div>
            <div className="box-ligth">
                <div className={`red ${selected == "red" ? "ligth-on" : ""}`} 
                    onClick={ () =>changeColor("red")}
                ></div>
                <div className={`yellow  ${selected == "yellow" ? "ligth-on" : ""}`}
                    onClick={() =>changeColor("yellow")}
                ></div>
                <div className={`green ${selected == "green" ? "ligth-on" : " "}`}
                onClick={() =>changeColor("green")}
                ></div>

            </div>
        </main>
    )
}
export default TrafficLight 