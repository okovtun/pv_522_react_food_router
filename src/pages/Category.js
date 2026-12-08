import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getFilteredCategory } from '../api';
import MealList from '../conponents/MealList';

function Category()
{
	const { name } = useParams();
	const [meals, setMeals] = useState([]);
	//console.log(name);
	//console.log(meals);
	useEffect
	(
		() =>
		{
			getFilteredCategory(name).then(data => setMeals(data.meals));
		},
		[name]
	)

	return (
		<div className="wrap">
			<MealList meals={ meals } />
		</div>
	)
}
export default Category;