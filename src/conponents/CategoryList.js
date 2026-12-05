import CategoryItem from "./CategoryItem";
import './CategoryList.css';

function CategoryList(props)
{
	return (
		<div className="category-list">
		{
			props.catalog.map
			(
				element =>
				(
					<CategoryItem key={element.idCategory} {...element} />
				)
			)
		}
		</div>
	)
}
export default CategoryList;