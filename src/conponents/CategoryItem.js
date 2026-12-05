import './CategoryItem.css';

function CategoryItem(props)
{
	return (
		<div className="card">
			<img src={props.strCategoryThumb} title={props.strCategory} />
			<h2>{props.strCategory}</h2>
			<p>{ props.strCategoryDescription }</p>
			<div className="cardAction">
			<a href="#1">Open</a>
			</div>
		</div>
	)
}
export default CategoryItem;