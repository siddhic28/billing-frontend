import './DisplayCategory.css';
import Category from "../Category/Category.jsx";
import { assets } from "../../assets/assets.js";

const DisplayCategory = ({ selectedCategory, setSelectedCategory, categories }) => {

    const totalItems = categories.reduce(
        (acc, cat) => acc + (cat.items || 0),
        0
    );

    return (
        <div className="row g-3" style={{ width: '100%', margin: 0 }}>

            {/* ALL ITEMS */}
            <div className="col-md-3 col-sm-6" style={{ padding: '0 10px' }}>
                <Category
                    categoryName="All Items"
                    imgUrl={assets.device}
                    numberOfItems={totalItems}
                    bgColor="#6c757d"
                    isSelected={selectedCategory === ""}
                    onClick={() => setSelectedCategory("")}
                />
            </div>

            {/* CATEGORY CARDS */}
            {categories.map((category) => (
    <div
        key={category.category_id}
        className="col-md-3 col-sm-6"
        style={{ padding: '0 10px' }}
    >
        <Category
            categoryName={category.name}
            imgUrl={category.img_url}   // ✅ camelCase prop
            numberOfItems={category.items}
            bgColor={category.bg_color}
            isSelected={selectedCategory === category.category_id}
            onClick={() => setSelectedCategory(category.category_id)}
        />
    </div>
))}

        </div>
    );
};

export default DisplayCategory;
