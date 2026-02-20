import ItemForm from '../../components/ItemForm/ItemForm';
import ItemList from '../../components/ItemList/ItemList';
import './ManageItems.css';

const ManageItems = () => {
  return (
    <div className="items-container text-light">
      <div className="items-left">
        <ItemForm />
      </div>

      <div className="items-right">
        <ItemList />
      </div>
    </div>
  );
};

export default ManageItems;
