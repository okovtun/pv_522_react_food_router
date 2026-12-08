import Meal from './Meal';

function MealList(props)
{
	//console.log("MealList");
	//console.log(props);
	return (
		<div className="category-list">
			{
				props.meals.map
				(
					meal =>
					{
						//console.log(meal);
						return <Meal {...meal} />
						//<Meal key={meal.idMeal} {...meal} />
					}
				)
			}
		</div>
	)
}
export default MealList;