import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import LangToggle from './LangToggle';
import useScrollToTop from '../hooks/useScrollToTop';

export default function Layout() {
	const location = useLocation();
	useScrollToTop();

	useEffect(() => {
		const timer = setTimeout(() => {
			if (window.WOW) {
				window.WOW.prototype.sync();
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

	useEffect(() => {
		const typedText = document.querySelector('.typed-text');
		const cursor = document.querySelector('.cursor');
		if (!typedText || !cursor) return;

		const textArray = [
			'Rua Major Marcelino Dias, Luanda - Angola',
			'Av. Engenheiro Arantes 1900-221, Lisboa - Portugal',
		];

		let textArrayIndex = 0;
		let charIndex = 0;
		let timeoutId;

		const erase = () => {
			if (charIndex > 0) {
				cursor.classList.remove('blink');
				typedText.textContent = textArray[textArrayIndex].slice(
					0,
					charIndex - 1,
				);
				charIndex--;
				timeoutId = setTimeout(erase, 80);
			} else {
				cursor.classList.add('blink');
				textArrayIndex++;
				if (textArrayIndex > textArray.length - 1) {
					textArrayIndex = 0;
				}
				timeoutId = setTimeout(type, 1000);
			}
		};

		const type = () => {
			if (charIndex <= textArray[textArrayIndex].length - 1) {
				cursor.classList.remove('blink');
				typedText.textContent +=
					textArray[textArrayIndex].charAt(charIndex);
				charIndex++;
				timeoutId = setTimeout(type, 120);
			} else {
				cursor.classList.add('blink');
				timeoutId = setTimeout(erase, 1000);
			}
		};

		timeoutId = setTimeout(type, 100);

		return () => clearTimeout(timeoutId);
	}, [location.pathname]);

	return (
		<>
			<Header />
			<Outlet />
			<LangToggle />
			<Footer />
		</>
	);
}
