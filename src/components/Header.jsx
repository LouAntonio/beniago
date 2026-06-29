import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Header() {
	const { t, i18n } = useTranslation();

	const changeLanguage = (lng) => {
		i18n.changeLanguage(lng);
		localStorage.setItem('lang', lng);
	};

	return (
		<>
			<div
				className="container-fluid fixed-top px-0 wow fadeIn"
				data-wow-delay="0.1s"
			>
				<div className="top-bar row gx-0 align-items-center d-none d-lg-flex">
					<div
						className="col-lg-3 px-5 text-start"
						style={{ color: '#555' }}
					>
						<small>
							<i className="fa fa-map-marker-alt text-primary me-2"></i>
							<span className="typed-text"></span>
							<span className="cursor blink text-dark"></span>
							&nbsp;
						</small>
					</div>
					<div className="col-lg-9 px-5 text-end d-flex align-items-center justify-content-end gap-3">
						<small className="bv d-inline-block border border-white rounded text-primary fw-semi-bold py-1 px-3 animated slideInDown">
							{t('topbar.welcome')}
						</small>
						<small>
							<i className="fa fa-envelope text-primary me-2"></i>
							<a href="mailto:geral@beniago.com">
								geral@beniago.com
							</a>
						</small>
						<small>
							<i className="fa fa-phone-alt text-primary me-2"></i>
							<a href="tel:+244928800070">+244 928 800 070</a>
						</small>
						<small className="ms-2">
							<i className="fa fa-phone-alt text-primary me-2"></i>
							<a href="tel:949410976">949 410 976</a>
						</small>
						<div className="d-flex align-items-center gap-1 ms-3">
							<img
								src="/img/language/pt.png"
								alt="PT"
								onClick={() => changeLanguage('pt')}
								style={{
									width: '22px',
									height: '15px',
									cursor: 'pointer',
									opacity: i18n.language === 'pt' ? 1 : 0.4,
									border: i18n.language === 'pt' ? '1px solid #c29d53' : '1px solid transparent',
								}}
							/>
							<img
								src="/img/language/en.png"
								alt="EN"
								onClick={() => changeLanguage('en')}
								style={{
									width: '22px',
									height: '15px',
									cursor: 'pointer',
									opacity: i18n.language === 'en' ? 1 : 0.4,
									border: i18n.language === 'en' ? '1px solid #c29d53' : '1px solid transparent',
								}}
							/>
						</div>
					</div>
				</div>

				<nav
					className="navbar navbar-expand-lg navbar-light py-lg-0 px-lg-5 wow fadeIn"
					data-wow-delay="0.1s"
				>
					<NavLink to="/" className="navbar-brand ms-4 ms-lg-0">
						<img
							src="/img/logo2.png"
							alt=""
							style={{ width: '250px' }}
						/>
					</NavLink>
					<button
						type="button"
						className="navbar-toggler me-4"
						data-bs-toggle="collapse"
						data-bs-target="#navbarCollapse"
					>
						<span
							className="navbar-toggler-icon"
							style={{ backgroundImage: 'none!important' }}
						>
							<i
								className="fa fa-bars"
								style={{ margin: '6px' }}
							></i>
						</span>
					</button>
					<div
						className="collapse navbar-collapse"
						id="navbarCollapse"
					>
						<div className="navbar-nav ms-auto p-4 p-lg-0">
							<NavLink to="/" end className="nav-item nav-link">
								{t('nav.home')}
							</NavLink>
							<NavLink to="/sobre" className="nav-item nav-link">
								{t('nav.about')}
							</NavLink>
							<NavLink
								to="/compromisso"
								className="nav-item nav-link"
							>
								{t('nav.commitment')}
							</NavLink>
							<NavLink
								to="/instalacoes"
								className="nav-item nav-link"
							>
								{t('nav.facilities')}
							</NavLink>
							<NavLink
								to="/equipa"
								className="nav-item nav-link"
							>
								{t('nav.team')}
							</NavLink>
							<NavLink
								to="/parceiros"
								className="nav-item nav-link"
							>
								{t('nav.partners')}
							</NavLink>
							<a
								href="/catalogo/Catalogo_Beniago_Saude.pdf"
								download
								className="nav-item nav-link"
							>
								{t('nav.catalog')}
							</a>
							<NavLink
								to="/contacto"
								className="nav-item nav-link"
							>
								{t('nav.contact')}
							</NavLink>
							<div className="d-flex d-lg-none align-items-center gap-1 ms-3 mt-2">
								<img
									src="/img/language/pt.png"
									alt="PT"
									onClick={() => changeLanguage('pt')}
									style={{
										width: '22px',
										height: '15px',
										cursor: 'pointer',
										opacity: i18n.language === 'pt' ? 1 : 0.4,
									}}
								/>
								<img
									src="/img/language/en.png"
									alt="EN"
									onClick={() => changeLanguage('en')}
									style={{
										width: '22px',
										height: '15px',
										cursor: 'pointer',
										opacity: i18n.language === 'en' ? 1 : 0.4,
									}}
								/>
							</div>
						</div>
					</div>
				</nav>
			</div>
		</>
	);
}
