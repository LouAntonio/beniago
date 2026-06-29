import { NavLink } from 'react-router-dom';

export default function Header() {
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
					<div className="col-lg-9 px-5 text-end">
						<small className="bv d-inline-block border border-white rounded text-primary fw-semi-bold py-1 px-3 animated slideInDown">
							Benvindo à Beniago Internacional
						</small>
						<small>
							<i className="fa fa-envelope text-primary me-2"></i>
							<a href="mailto:geral@beniago.com">
								geral@beniago.com
							</a>
						</small>
						<small className="ms-4">
							<i className="fa fa-phone-alt text-primary me-2"></i>
							<a href="tel:+244928800070">+244 928 800 070</a>
						</small>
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
							<span className="nav-item nav-link active slogan">
								A sua Saúde é a nossa Motivação
							</span>
							<NavLink to="/" end className="nav-item nav-link">
								Home
							</NavLink>
							<NavLink to="/sobre" className="nav-item nav-link">
								Quem Somos
							</NavLink>
							<NavLink
								to="/parceiros"
								className="nav-item nav-link"
							>
								Parceiros
							</NavLink>
							<span className="nav-item nav-link">Armazém</span>
							<span className="nav-item nav-link">Catálogo</span>
							<NavLink
								to="/contacto"
								className="nav-item nav-link"
							>
								Contacto
							</NavLink>
							<a
								href="#"
								style={{
									display: 'none',
									alignItems: 'center',
									marginLeft: '15px',
								}}
							>
								<img
									src="/img/language/en.png"
									style={{ width: '25px', height: '25px' }}
								/>
							</a>
						</div>
						<div className="d-none ms-2">
							<a
								className="btn btn-light btn-sm-square rounded-circle ms-3"
								href="#"
							>
								<small className="fab fa-facebook-f text-primary"></small>
							</a>
							<a
								className="btn btn-light btn-sm-square rounded-circle ms-3"
								href="#"
							>
								<small className="fab fa-instagram text-primary"></small>
							</a>
							<a
								className="btn btn-light btn-sm-square rounded-circle ms-3"
								href="#"
							>
								<small className="fab fa-whatsapp text-primary"></small>
							</a>
						</div>
					</div>
				</nav>
			</div>
		</>
	);
}
