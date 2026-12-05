import { useState, useEffect } from 'react';
import { getAllCategories } from '../api';
import CategoryList from '../conponents/CategoryList';

function Home()
{
	const [catalog, setCatalog] = useState([]);
	useEffect
	(
		() =>
		{
			getAllCategories().then
			(
				(data) =>
				{
					setCatalog(data.categories);
				}
			)
		},
		[]
	)
	return (
		<div className="wrap">
			{/*<h1>Food router homepage</h1>*/}
			<CategoryList catalog={ catalog } />
		</div>
	)
}
export default Home;