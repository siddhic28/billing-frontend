import { useContext, useState } from "react";
import { assets } from "../../assets/assets.js";
import { AppContext } from "../../context/AppContext.jsx";
import toast from "react-hot-toast";
import { addItem } from "../../service/ItemService.js";

const ItemForm = () => {
    const { categories, setItemsData, itemsData, setCategories } = useContext(AppContext);
    const [image, setImage] = useState(false);
    const [loading, setLoading] = useState(false);

    const [data, setData] = useState({
        name: "",
        categoryId: "",
        price: "",
        description: "",
    });

    const onChangeHandler = (e) => {
        const { name, value } = e.target;
        setData((prev) => ({ ...prev, [name]: value }));
    };

    const onSubmitHandler = async (e) => {
        e.preventDefault();

        if (!image) {
            toast.error("Select image");
            return;
        }

        console.log("Sending data:", data);

        setLoading(true);

        const formData = new FormData();
        formData.append("item", JSON.stringify(data));
        formData.append("file", image);

        try {
            const response = await addItem(formData);

            if (response.status === 201) {

                setItemsData([...itemsData, response.data]);

                // 🔥 FIXED HERE (use category_id)
                setCategories((prevCategories) =>
                    prevCategories.map((category) =>
                        category.category_id === data.categoryId
                            ? { ...category, items: category.items + 1 }
                            : category
                    )
                );

                toast.success("Item added");

                setData({
                    name: "",
                    description: "",
                    price: "",
                    categoryId: "",
                });

                setImage(false);
            } else {
                toast.error("Unable to add item");
            }

        } catch (error) {
            console.error("Backend error:", error?.response?.data || error);
            toast.error("Unable to add item");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="item-form-container" style={{ height: '100vh', overflowY: 'auto', overflowX: 'hidden' }}>
            <div className="mx-2 mt-2">
                <div className="row">
                    <div className="card col-md-12 form-container">
                        <div className="card-body">
                            <form onSubmit={onSubmitHandler}>

                                {/* Image Upload */}
                                <div className="mb-3">
                                    <label htmlFor="image" className="form-label">
                                        <img
                                            src={image ? URL.createObjectURL(image) : assets.upload}
                                            alt=""
                                            width={48}
                                        />
                                    </label>
                                    <input
                                        type="file"
                                        name="image"
                                        id="image"
                                        className="form-control"
                                        hidden
                                        onChange={(e) => setImage(e.target.files[0])}
                                    />
                                </div>

                                {/* Name */}
                                <div className="mb-3">
                                    <label htmlFor="name" className="form-label">Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        id="name"
                                        className="form-control"
                                        placeholder="Item Name"
                                        onChange={onChangeHandler}
                                        value={data.name}
                                        required
                                    />
                                </div>

                                {/* Category */}
                                <div className="mb-3">
                                    <label className="form-label" htmlFor="category">
                                        Category
                                    </label>

                                    <select
                                        name="categoryId"
                                        id="category"
                                        className="form-control"
                                        onChange={onChangeHandler}
                                        value={data.categoryId}
                                        required
                                    >
                                        <option value="">--SELECT CATEGORY--</option>

                                        {/* 🔥 FIXED HERE (use category_id) */}
                                        {categories.map((category, index) => (
                                            <option
                                                key={index}
                                                value={category.category_id}
                                            >
                                                {category.name}
                                            </option>
                                        ))}

                                    </select>
                                </div>

                                {/* Price */}
                                <div className="mb-3">
                                    <label htmlFor="price" className="form-label">Price</label>
                                    <input
                                        type="number"
                                        name="price"
                                        id="price"
                                        className="form-control"
                                        placeholder="₹200.00"
                                        onChange={onChangeHandler}
                                        value={data.price}
                                        required
                                    />
                                </div>

                                {/* Description */}
                                <div className="mb-3">
                                    <label htmlFor="description" className="form-label">Description</label>
                                    <textarea
                                        rows="5"
                                        name="description"
                                        id="description"
                                        className="form-control"
                                        placeholder="Write content here.."
                                        onChange={onChangeHandler}
                                        value={data.description}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-warning w-100"
                                    disabled={loading}
                                >
                                    {loading ? "Loading..." : "Save"}
                                </button>

                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ItemForm;
