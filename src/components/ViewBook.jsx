import React from "react";
import Navigation from "./Navigation";

const ViewBook = () => {
  return (
    <div>
      <Navigation />

      <div className="container">
        <div className="row g-3">

          {/* Book 1 */}
          <div className="col-12 col-sm-6 col-md-6 col-lg-4">
            <div className="card">
              <img
                src="https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSVO2ADdLnNeZRmRlD0A0_tV8oq67p4fYqDrrhCWToT_nAb7u4ByD4CounLaiO7oiap1IaHH75btXgT1fgRH_gXtxyRRLbKkmBJe5MtlcexIIjKfKoY3uPIvA"
                className="card-img-top"
                height="410"
                alt="Strangers"
              />

              <div className="card-body">
                <h5 className="card-title">STRANGERS</h5>
                <p className="card-text">AUTHOR : DAVID</p>
                <p className="card-text">PRICE : $25</p>

                <button className="btn btn-info">
                  ADD TO CART
                </button>
              </div>
            </div>
          </div>

          {/* Book 2 */}
          <div className="col-12 col-sm-6 col-md-6 col-lg-4">
            <div className="card">
              <img
                src="https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRZcpoXsvcSYqTdL3Fx8kTpx3gTTzReHl98j8q8TbgJUL2p1trZr24bzYUC100f94Zt7ZaO8V1LJwLZ17514O_4d3O4WwU-UH85_jhXsmxQzrhvCAnkvh4n"
                className="card-img-top"
                height="410"
                alt="Little Women"
              />

              <div className="card-body">
                <h5 className="card-title">
                  LITTLE WOMEN
                </h5>

                <p className="card-text">
                  AUTHOR : DAVID
                </p>

                <p className="card-text">
                  PRICE : $25
                </p>

                <button className="btn btn-info">
                  ADD TO CART
                </button>
              </div>
            </div>
          </div>

          {/* Book 3 */}
          <div className="col-12 col-sm-6 col-md-6 col-lg-4">
            <div className="card">
              <img
                src="https://m.media-amazon.com/images/I/71UwSHSZRnS.jpg"
                className="card-img-top"
                height="410"
                alt="Power"
              />

              <div className="card-body">
                <h5 className="card-title">
                  POWER
                </h5>

                <p className="card-text">
                  AUTHOR : DAVID
                </p>

                <p className="card-text">
                  PRICE : $25
                </p>

                <button className="btn btn-info">
                  ADD TO CART
                </button>
              </div>
            </div>
          </div>

          {/* Book 4 */}
          <div className="col-12 col-sm-6 col-md-6 col-lg-4">
            <div className="card">
              <img
                src="https://m.media-amazon.com/images/I/81af+MCATTL.jpg"
                className="card-img-top"
                height="410"
                alt="Gatsby"
              />

              <div className="card-body">
                <h5 className="card-title">
                  GATSBY
                </h5>

                <p className="card-text">
                  PRICE : $35
                </p>

                <button className="btn btn-info">
                  ADD TO CART
                </button>
              </div>
            </div>
          </div>

          {/* Book 5 */}
          <div className="col-12 col-sm-6 col-md-6 col-lg-4">
            <div className="card">
              <img
                src="https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSZJEKZpaijpVEmPpN9Rw7G8-NqCM7FPOsYVgPJMJ-v0mvO3ExklqixgE8nYfV8RVjmhUDSIjeLDyEloImylkJsXNhGaiJtzKxa7z4HcHOTifCbGxfXhwpxQ9hg"
                className="card-img-top"
                height="410"
                alt="Heal"
              />

              <div className="card-body">
                <h5 className="card-title">
                  HEAL
                </h5>

                <p className="card-text">
                  PRICE : $35
                </p>

                <button className="btn btn-info">
                  ADD TO CART
                </button>
              </div>
            </div>
          </div>
          </div>
          </div>
          </div>
  )
}

export default ViewBook;