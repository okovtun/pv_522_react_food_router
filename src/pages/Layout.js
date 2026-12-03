import	{ Outlet } from 'react-router-dom'
import './Layout.css';
import Header from './Header';
import Footer from './Footer';
function Layout()
{
	return(
		<>
			<Header />
			<main className="content">
				<Outlet />
			</main>
			<Footer />
		</>
	)
}
export default Layout;