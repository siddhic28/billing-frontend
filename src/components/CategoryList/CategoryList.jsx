import './CategoryList.css';
import { useContext, useState } from "react";
import { AppContext } from "../../context/AppContext.jsx";
import { deleteCategory } from "../../service/CategoryService.js";
import toast from "react-hot-toast";

const CategoryList = () => {

    const { categories, setCategories } = useContext(AppContext);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredCategories = categories.filter(category =>
        category.name?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const deleteByCategoryId = async (categoryId) => {

        if (!categoryId) {
            toast.error("Invalid Category ID");
            return;
        }

        try {
            const response = await deleteCategory(categoryId);

            if (response.status === 204) {

                // 🔥 FIXED (use category_id)
                const updatedCategories = categories.filter(
                    category => category.category_id !== categoryId
                );

                setCategories(updatedCategories);
                toast.success("Category deleted");

            } else {
                toast.error("Unable to delete category");
            }

        } catch (error) {
            console.error("Delete error:", error?.response?.data || error);
            toast.error("Unable to delete category");
        }
    };

    return (
        <div
            className="category-list-container"
            style={{ height: '100vh', overflowY: 'auto', overflowX: 'hidden' }}
        >
            {/* Search */}
            <div className="row pe-2">
                <div className="input-group mb-3">
                    <input
                        type="text"
                        placeholder="Search by keyword"
                        className="form-control"
                        onChange={(e) => setSearchTerm(e.target.value)}
                        value={searchTerm}
                    />
                    <span className="input-group-text bg-warning">
                        <i className="bi bi-search"></i>
                    </span>
                </div>
            </div>

            {/* Category Cards */}
            <div className="row g-3 pe-2">
                {filteredCategories.map((category) => (

                    <div key={category.category_id} className="col-12">

                        <div
                            className="card p-3 category-card"
                            style={{ backgroundColor: category.bg_color }}  // 🔥 FIXED
                        >

                            <div className="d-flex align-items-center">

                                <div style={{ marginRight: '15px' }}>
                                    <img
                                        src={category.img_url}      // 🔥 FIXED
                                        alt={category.name}
                                        className="category-image"
                                    />
                                </div>

                                <div className="flex-grow-1">
                                    <h5 className="mb-1 text-white">
                                        {category.name}
                                    </h5>
                                    <p className="mb-0 text-white">
                                        {category.items} Items
                                    </p>
                                </div>

                                {/* { <div>
                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() =>
                                            deleteByCategoryId(category.category_id)   // 🔥 FIXED
                                        }
                                    >
                                        <i className="bi bi-trash"></i>
                                    </button>
                                </div> } */}

                            </div>

                        </div>
                    </div>

                ))}
            </div>
        </div>
    );
};

export default CategoryList;
