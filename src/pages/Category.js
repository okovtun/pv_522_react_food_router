import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getFilteredCategory } from '../api';
import MealList from '../conponents/MealList';
import Preloader from '../conponents/Preloader';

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
			{
				meals.length == 0 ? <Preloader /> :
				<MealList meals={ meals } />
			}
		</div>
	)
}
export default Category;