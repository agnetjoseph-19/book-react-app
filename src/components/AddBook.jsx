import React from "react";
import Navigation from "./Navigation";

const AddBook = () => {
  return (
    <div>
      <Navigation />

      <div className="container">
        <div className="row g-3">

          <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
            <label className="form-label">ISBN</label>
            <input type="text" className="form-control" />
          </div>
<br></br>
          <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
            <label className="form-label">Title</label>
            <input type="text" className="form-control" />
          </div>
<br></br>
          <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
            <label className="form-label">Author</label>
            <input type="text" className="form-control" />
          </div>
<br></br>
          <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
            <label className="form-label">Publisher</label>
            <input type="text" className="form-control" />
          </div>
<br></br>
          <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
            <label className="form-label">Genre</label>
            <input type="text" className="form-control" />
          </div>
<br></br>
          <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
            <label className="form-label">Edition</label>
            <input type="text" className="form-control" />
          </div>
<br></br>
          <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
            <label className="form-label">No of Copies</label>
            <input type="text" className="form-control" />
          </div>
<br></br>
          <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
            <label className="form-label">Price</label>
            <input type="text" className="form-control" />
          </div>
<br></br>
          <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
            <label className="form-label">Publication Year</label>
            <input type="date" className="form-control" />
          </div>
<br></br>
          <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
            <label className="form-label">Shelf Location</label>
            <input type="text" className="form-control" />
          </div>
<br></br>
          <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
            <button className="btn btn-info">
              SUBMIT
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AddBook;