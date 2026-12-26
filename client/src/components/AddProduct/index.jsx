
import React, { Component } from "react";
import "./index.css";

class AddProduct extends Component {
  constructor(props) {
    super(props);

    this.state = {
      name: "",
      description: "",
      price: "",
      quantity: "",
      category: "Vegetables",
      image: null,
      imagePreview: ""
    };
  }

  handleChange = (event) => {
    const { name, value } = event.target;
    this.setState({ [name]: value });
  };

  handleImageChange = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif"
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Please select a JPG, PNG, WEBP or GIF image.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be less than 5 MB.");
      event.target.value = "";
      return;
    }

    if (this.state.imagePreview) {
      URL.revokeObjectURL(this.state.imagePreview);
    }

    this.setState({
      image: file,
      imagePreview: URL.createObjectURL(file)
    });
  };

  handleSubmit = (event) => {
    event.preventDefault();

    const {
      name,
      description,
      price,
      quantity,
      category,
      image
    } = this.state;

    if (!name.trim() || !price || quantity === "") {
      alert("Please fill in all required fields.");
      return;
    }

    if (
      !Number.isFinite(Number(price)) ||
      Number(price) <= 0 ||
      !Number.isInteger(Number(quantity)) ||
      Number(quantity) < 0
    ) {
      alert("Enter a valid price and whole-number stock quantity.");
      return;
    }

    const formData = new FormData();

    formData.append("name", name.trim());
    formData.append("description", description.trim());
    formData.append("price", price);
    formData.append("quantity", quantity);
    formData.append("category", category);

    if (image) {
      formData.append("image", image);
    }

    this.props.onAddProduct(formData);
  };

  componentWillUnmount() {
    if (this.state.imagePreview) {
      URL.revokeObjectURL(this.state.imagePreview);
    }
  }

  render() {
    const { onNavigate, loading } = this.props;

    return (
      <div className="add-product-page">
        <div className="add-product-container">

          <div className="add-product-heading">
            <button
              type="button"
              className="add-product-back"
              onClick={() => onNavigate("dashboard")}
            >
              ← Back to Dashboard
            </button>

            <p className="add-product-eyebrow">
              FARMER WORKSPACE
            </p>

            <h1>Add Your Farm Product</h1>

            <p>
              Share your fresh farm produce with customers.
            </p>
          </div>

          <form
            className="add-product-form"
            onSubmit={this.handleSubmit}
          >
            <div className="add-product-form-grid">

              <div className="add-product-fields">

                <div className="add-product-field">
                  <label>Product Name *</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Example: Fresh Tomatoes"
                    value={this.state.name}
                    onChange={this.handleChange}
                    required
                  />
                </div>

                <div className="add-product-field">
                  <label>Product Category *</label>
                  <select
                    name="category"
                    value={this.state.category}
                    onChange={this.handleChange}
                  >
                    <option value="Vegetables">Vegetables</option>
                    <option value="Fruits">Fruits</option>
                    <option value="Grains">Grains</option>
                    <option value="Dairy">Dairy Products</option>
                    <option value="Organic">Organic Products</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="add-product-two-columns">
                  <div className="add-product-field">
                    <label>Price (₹) *</label>
                    <input
                      type="number"
                      name="price"
                      placeholder="Enter price"
                      min="0.01"
                      step="0.01"
                      value={this.state.price}
                      onChange={this.handleChange}
                      required
                    />
                  </div>

                  <div className="add-product-field">
                    <label>Stock Quantity *</label>
                    <input
                      type="number"
                      name="quantity"
                      placeholder="Enter quantity"
                      min="0"
                      step="1"
                      value={this.state.quantity}
                      onChange={this.handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="add-product-field">
                  <label>Product Description</label>
                  <textarea
                    name="description"
                    placeholder="Describe your product, its freshness and quality..."
                    rows="5"
                    value={this.state.description}
                    onChange={this.handleChange}
                  />
                </div>

              </div>

              <div className="add-product-image-section">
                <label>Product Image</label>

                <div className="add-product-image-preview">
                  {this.state.imagePreview ? (
                    <img
                      src={this.state.imagePreview}
                      alt="Product preview"
                    />
                  ) : (
                    <div className="add-product-image-placeholder">
                      <span>🌿</span>
                      <p>Upload your product image</p>
                      <small>JPG, PNG, WEBP or GIF</small>
                    </div>
                  )}
                </div>

                <label
                  className="add-product-upload-btn"
                  htmlFor="farm-product-image"
                >
                  Choose Image
                </label>

                <input
                  id="farm-product-image"
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  onChange={this.handleImageChange}
                  hidden
                />

                {this.state.image && (
                  <p className="add-product-file-name">
                    {this.state.image.name}
                  </p>
                )}

                <p className="add-product-image-note">
                  Maximum image size: 5 MB
                </p>
              </div>

            </div>

            <div className="add-product-form-actions">
              <button
                type="button"
                className="add-product-cancel"
                onClick={() => onNavigate("dashboard")}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="add-product-submit"
                disabled={loading}
              >
                {loading ? "Adding Product..." : "Publish Product"}
              </button>
            </div>

          </form>
        </div>
      </div>
    );
  }
}

export default AddProduct;
