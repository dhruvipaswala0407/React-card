import { useState } from "react";

function Card() {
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
                    src="https://www.campusshoes.com/cdn/shop/files/TAIL_22G-13509_WHITE-LGREY_01.webp?v=1791799554"
                    className="card-img-top"
                    alt="Campus shoes shopping card"
                />
                <div className="card-body">
                    <h5 className="card-title">Shopping Card</h5>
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
            <div className="card" style={{ width: "18rem" }}>
                <img
                    src="https://www.campusshoes.com/cdn/shop/files/TAIL_22G-13509_WHITE-LGREY_01.webp?v=1791799554"
                    className="card-img-top"
                    alt="Campus shoes shopping card"
                />
                <div className="card-body">
                    <h5 className="card-title">Shopping Card</h5>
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
            <div className="card" style={{ width: "18rem" }}>
                <img
                    src="https://www.campusshoes.com/cdn/shop/files/TAIL_22G-13509_WHITE-LGREY_01.webp?v=1791799554"
                    className="card-img-top"
                    alt="Campus shoes shopping card"
                />
                <div className="card-body">
                    <h5 className="card-title">Shopping Card</h5>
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