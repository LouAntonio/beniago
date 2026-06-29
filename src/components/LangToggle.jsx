import { useTranslation } from 'react-i18next';

export default function LangToggle() {
	const { i18n } = useTranslation();

	return (
		<div className="lang-switcher">
			<button
				className={`lang-btn${i18n.language === 'pt' ? ' active' : ''}`}
				onClick={() => {
					i18n.changeLanguage('pt');
					localStorage.setItem('lang', 'pt');
				}}
			>
				PT
			</button>
			<button
				className={`lang-btn${i18n.language === 'en' ? ' active' : ''}`}
				onClick={() => {
					i18n.changeLanguage('en');
					localStorage.setItem('lang', 'en');
				}}
			>
				EN
			</button>
		</div>
	);
}
