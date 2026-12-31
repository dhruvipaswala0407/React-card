import { useState } from "react";

function Card({name, img}) {

    const [count, setCount] = useState(1);
    const increment = () => {
        setCount((prev) => prev + 1);
    };
    const decrement = () => {
        setCount((prev) => (prev > 1 ? prev - 1 : 1));
    };

    return (
        <main className="container d-flex justify-content-evenly pt-5 ">
            <div className="card" style={{ width: "18rem" }}>
                <img
                    src={img}
                    className="card-img-top"
                    alt="Campus shoes shopping card"
                    style={{width:"285px", height:"200px", objectFit:"cover"}}
                />
                <div className="card-body">
                    <h5 className="card-title">{name}</h5>
                    <p className="card-text">
                        Some quick example text to build on the card title and make up the bulk of the card's content.
                    </p>
                    <div className="d-flex justify-content-evenly align-items-center" style={{ width: "150px" }}>
                        <button onClick={increment} className="btn btn-primary">
                            +
                        </button>
                        <span className="card-text fs-5 mb-0">{count}</span>
                        <button onClick={decrement} className="btn btn-primary">
                            -
                        </button>
                    </div>
                </div>
            </div>
        </main>

    );
}

export default Card;