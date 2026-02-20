import './Explore.css';
import { useContext, useState } from "react";
import { AppContext } from "../../context/AppContext.jsx";
import DisplayCategory from "../../components/DisplayCategory/DisplayCategory.jsx";
import DisplayItems from "../../components/DisplayItems/DisplayItems.jsx";
import CustomerForm from "../../components/CustomerForm/CustomerForm.jsx";
import CartItems from "../../components/CartItems/CartItems.jsx";
import CartSummary from "../../components/CartSummary/CartSummary.jsx";

const Explore = () => {

    const { categories } = useContext(AppContext);

    const [selectedCategory, setSelectedCategory] = useState("");
    const [customerName, setCustomerName] = useState("");
    const [mobileNumber, setMobileNumber] = useState("");

    return (
        <div className="explore-container text-light">

            {/* LEFT SIDE */}
            <div className="left-column">

                {/* Categories */}
                <div className="first-row overflow-auto">
                    <DisplayCategory
                        selectedCategory={selectedCategory}
                        setSelectedCategory={setSelectedCategory}
                        categories={categories}
                    />
                </div>

                <hr className="horizontal-line" />

                {/* Items */}
                <div className="second-row overflow-auto">
                    <DisplayItems selectedCategory={selectedCategory} />
                </div>

            </div>


            {/* RIGHT SIDE (Cart Section) */}
            <div className="right-column">

                {/* Scrollable Content */}
                <div className="cart-content">

                    <CustomerForm
                        customerName={customerName}
                        mobileNumber={mobileNumber}
                        setMobileNumber={setMobileNumber}
                        setCustomerName={setCustomerName}
                    />

                    <hr className="my-3 text-light" />

                    <CartItems />

                </div>

                {/* Fixed Bottom Summary */}
                <div className="cart-summary-container">

                    <CartSummary
                        customerName={customerName}
                        mobileNumber={mobileNumber}
                        setMobileNumber={setMobileNumber}
                        setCustomerName={setCustomerName}
                    />

                </div>

            </div>

        </div>
    );
};

export default Explore;
