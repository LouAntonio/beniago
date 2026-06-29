import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import useScrollToTop from '../hooks/useScrollToTop';

export default function Layout() {
	const location = useLocation();
	useScrollToTop();

	useEffect(() => {
		const timer = setTimeout(() => {
			if (window.WOW) {
				new window.WOW().init();
			}
			if (window.jQuery && window.jQuery.fn.counterUp) {
				window.jQuery('[data-toggle="counter-up"]').counterUp({
					delay: 10,
					time: 2000,
				});
			}
		}, 100);

		return () => clearTimeout(timer);
	}, [location.pathname]);

	return (
		<>
			<Header />
			<Outlet />
			<Footer />
		</>
	);
}
