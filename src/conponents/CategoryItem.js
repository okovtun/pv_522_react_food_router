import { Link } from 'react-router-dom';
import './CategoryItem.css';

function CategoryItem(props)
{
	return (
		<div className="card">
			<img src={props.strCategoryThumb} title={props.strCategory} />
			<h2>{props.strCategory}</h2>
			<p>{ props.strCategoryDescription.slice(0, 80) }</p>
			<div className="card-action">
				<Link to={ `/category/${props.strCategory}` } >Open</Link>
			</div>
		</div>
	)
}
export default CategoryItem;