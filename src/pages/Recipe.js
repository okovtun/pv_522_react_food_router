import './Recipe.css';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getMealByID } from '../api';
import Preloader from '../conponents/Preloader';

function Recipe()
{
	const { id } = useParams();
	const [recipe, setRecipe] = useState({});

	useEffect
	(
		() =>
		{
			getMealByID(id).then
			(
				(data) =>
				{
					setRecipe(data.meals[0])
				}
			)
		},
		[id]
	);

	console.log("Recipe:", recipe)
	return (
		<div className="wrap">
			{
				!recipe.idMeal
				?
				<Preloader />
				:
				<div className="recipe">
					<img src={recipe.strMealThumb} />
				</div>
			}
		</div>
	)
}
export default Recipe;