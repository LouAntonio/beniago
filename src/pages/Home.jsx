import { useTranslation } from 'react-i18next';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function Home() {
	const { t } = useTranslation();
	useDocumentTitle('Beniago Internacional');

	return (
		<>
			<div
				className="container-fluid p-0 mb-5 wow fadeIn"
				data-wow-delay="0.1s"
			>
				<div
					id="header-carousel"
					className="carousel slide carousel-fade"
					data-bs-ride="carousel"
				>
					<div className="carousel-inner">
						<div className="carousel-item active">
							<img
								className="w-100"
								src="/img/bg.jpg"
								alt="Image"
							/>
							<div className="carousel-caption">
								<div className="container">
									<div className="row justify-content-start">
										<div className="col-lg-8">
											<h2
												className="slogan"
												style={{
													position: 'relative',
													top: 'auto',
													left: 'auto',
													transform: 'none',
													background:
														'rgba(0, 0, 0, 0.6)',
													backdropFilter:
														'blur(5px)',
													padding: '15px 25px',
													borderRadius: '10px',
													color: '#c29d53',
													border:
														'2px solid rgba(194, 157, 83, 0.3)',
													display: 'inline-block',
													fontSize: '1.2rem',
													fontWeight: 'bolder',
													textTransform:
														'uppercase',
													textShadow: 'none'
												}}
											>
												{t('hero.slogan')}
											</h2>
											<h1 className="display-4 mb-4 animated slideInDown d-none">
												{t('hero.title')}
											</h1>
											<a
												href={`tel:${t('hero.phone').replace(/\s/g, '')}`}
												className="btn btn-primary py-2 px-4 animated slideInDown bv"
												style={{
													position: 'absolute',
													right: '14vw',
													bottom: '20vh',
													borderWidth: '2px',
													fontWeight: 800,
												}}
											>
												<i className="fa fa-phone-alt me-2"></i>
												{t('hero.phone')}
											</a>
											<a
												href="/sobre/"
												className="btn btn-primary py-3 px-5 animated slideInDown bv"
												style={{
													position: 'absolute',
													right: '4vw',
													bottom: '20vh',
													borderWidth: '2px',
													fontWeight: 800,
												}}
											>
												{t('hero.cta')}
											</a>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
					<button
						className="carousel-control-prev"
						type="button"
						data-bs-target="#header-carousel"
						data-bs-slide="prev"
					>
						<span
							className="carousel-control-prev-icon"
							aria-hidden="true"
						></span>
						<span className="visually-hidden">
							{t('carousel.prev')}
						</span>
					</button>
					<button
						className="carousel-control-next"
						type="button"
						data-bs-target="#header-carousel"
						data-bs-slide="next"
					>
						<span
							className="carousel-control-next-icon"
							aria-hidden="true"
						></span>
						<span className="visually-hidden">
							{t('carousel.next')}
						</span>
					</button>
				</div>
			</div>

			<div className="container-xxl py-5">
				<div className="container">
					<div className="row g-4 align-items-end mb-4">
						<div
							className="col-lg-6 wow fadeInUp"
							data-wow-delay="0.1s"
						>
							<img
								className="img-fluid rounded"
								src="/img/about.jpg"
							/>
						</div>
						<div
							className="col-lg-6 wow fadeInUp"
							data-wow-delay="0.3s"
						>
							<p className="d-inline-block border rounded text-primary fw-semi-bold py-1 px-3">
								{t('home.about.badge')}
							</p>
							<h1 className="display-5 mb-4">
								{t('home.about.title')}
							</h1>
							<p className="mb-4">{t('home.about.desc1')}</p>
							<p className="mb-4">{t('home.about.desc2')}</p>
							<div className="border rounded p-4">
								<nav>
									<div
										className="nav nav-tabs mb-3 mvv"
										id="nav-tab"
										role="tablist"
									>
										<button
											className="nav-link fw-semi-bold active"
											id="nav-story-tab"
											data-bs-toggle="tab"
											data-bs-target="#nav-story"
											type="button"
											role="tab"
											aria-controls="nav-story"
											aria-selected="true"
										>
											{t('tabs.mission')}
										</button>
										<button
											className="nav-link fw-semi-bold"
											id="nav-mission-tab"
											data-bs-toggle="tab"
											data-bs-target="#nav-mission"
											type="button"
											role="tab"
											aria-controls="nav-mission"
											aria-selected="false"
										>
											{t('tabs.vision')}
										</button>
										<button
											className="nav-link fw-semi-bold"
											id="nav-vision-tab"
											data-bs-toggle="tab"
											data-bs-target="#nav-vision"
											type="button"
											role="tab"
											aria-controls="nav-vision"
											aria-selected="false"
										>
											{t('tabs.values')}
										</button>
									</div>
								</nav>
								<div
									className="tab-content"
									id="nav-tabContent"
								>
									<div
										className="tab-pane fade show active"
										id="nav-story"
										role="tabpanel"
										aria-labelledby="nav-story-tab"
									>
										<p>{t('tabs.missionText')}</p>
									</div>
									<div
										className="tab-pane fade"
										id="nav-mission"
										role="tabpanel"
										aria-labelledby="nav-mission-tab"
									>
										<p>{t('tabs.visionText')}</p>
									</div>
									<div
										className="tab-pane fade"
										id="nav-vision"
										role="tabpanel"
										aria-labelledby="nav-vision-tab"
									>
										<p>
											<ul>
												{t('tabs.valuesList').map(
													(val, i) => (
														<li key={i}>{val}</li>
													),
												)}
											</ul>
										</p>
									</div>
								</div>
							</div>
						</div>
					</div>
					<div
						className="border rounded p-4 wow fadeInUp"
						data-wow-delay="0.1s"
					>
						<div className="row g-4">
							<div
								className="col-lg-4 wow fadeIn"
								data-wow-delay="0.1s"
							>
								<div className="h-100">
									<div className="d-flex">
										<div className="flex-shrink-0 btn-lg-square rounded-circle bg-primary">
											<i className="fa fa-star text-white"></i>
										</div>
										<div className="ps-3">
											<h4>
												{t(
													'home.about.features.prestige.title',
												)}
											</h4>
											<span>
												{t(
													'home.about.features.prestige.desc',
												)}
											</span>
										</div>
										<div className="border-end d-none d-lg-block"></div>
									</div>
									<div className="border-bottom mt-4 d-block d-lg-none"></div>
								</div>
							</div>
							<div
								className="col-lg-4 wow fadeIn"
								data-wow-delay="0.3s"
							>
								<div className="h-100">
									<div className="d-flex">
										<div className="flex-shrink-0 btn-lg-square rounded-circle bg-primary">
											<i className="fa fa-users text-white"></i>
										</div>
										<div className="ps-3">
											<h4>
												{t(
													'home.about.features.team.title',
												)}
											</h4>
											<span>
												{t(
													'home.about.features.team.desc',
												)}
											</span>
										</div>
										<div className="border-end d-none d-lg-block"></div>
									</div>
									<div className="border-bottom mt-4 d-block d-lg-none"></div>
								</div>
							</div>
							<div
								className="col-lg-4 wow fadeIn"
								data-wow-delay="0.5s"
							>
								<div className="h-100">
									<div className="d-flex">
										<div className="flex-shrink-0 btn-lg-square rounded-circle bg-primary">
											<i
												className="fa fa-phone text-white"
												style={{ rotate: '90deg' }}
											></i>
										</div>
										<div className="ps-3">
											<h4>
												{t(
													'home.about.features.support.title',
												)}
											</h4>
											<span>
												{t(
													'home.about.features.support.desc',
												)}
											</span>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			<div className="container-fluid facts my-5 py-5">
				<div className="container py-5">
					<div className="row g-5">
						<div
							className="col-sm-4 text-center wow fadeIn"
							data-wow-delay="0.1s"
						>
							<i className="fa fa-users fa-3x text-white mb-3"></i>
							<h1
								className="display-4 text-white"
								data-toggle="counter-up"
							>
								97
							</h1>
							<span className="fs-5 text-white">
								{t('home.counters.clients')}
							</span>
							<hr className="bg-white w-25 mx-auto mb-0" />
						</div>
						<div
							className="col-sm-4 text-center wow fadeIn"
							data-wow-delay="0.3s"
						>
							<i className="fa fa-check fa-3x text-white mb-3"></i>
							<h1
								className="display-4 text-white"
								data-toggle="counter-up"
							>
								35
							</h1>
							<span className="fs-5 text-white">
								{t('home.counters.projects')}
							</span>
							<hr className="bg-white w-25 mx-auto mb-0" />
						</div>
						<div
							className="col-sm-4 text-center wow fadeIn"
							data-wow-delay="0.5s"
						>
							<i className="fa fa-users-cog fa-3x text-white mb-3"></i>
							<h1
								className="display-4 text-white"
								data-toggle="counter-up"
							>
								15
							</h1>
							<span className="fs-5 text-white">
								{t('home.counters.employees')}
							</span>
							<hr className="bg-white w-25 mx-auto mb-0" />
						</div>
					</div>
				</div>
			</div>

			<div className="container-xxl feature py-5">
				<div className="container">
					<div className="row g-5 align-items-center">
						<div
							className="col-lg-6 wow fadeInUp"
							data-wow-delay="0.1s"
						>
							<p className="d-inline-block border rounded text-primary fw-semi-bold py-1 px-3">
								{t('home.whyUs.badge')}
							</p>
							<h3 className="mb-4">{t('home.whyUs.title')}</h3>
							<p className="mb-4">{t('home.whyUs.desc')}</p>
						</div>
						<div className="col-lg-6">
							<div className="row g-4 align-items-center">
								<div className="col-md-6">
									<div className="row g-4">
										<div
											className="col-12 wow fadeIn"
											data-wow-delay="0.3s"
										>
											<div className="feature-box border rounded p-4">
												<i className="fa fa-check fa-3x text-primary mb-3"></i>
												<h4 className="mb-3">
													{t(
														'home.whyUs.items.quality.title',
													)}
												</h4>
												<p className="mb-3">
													{t(
														'home.whyUs.items.quality.desc',
													)}
												</p>
											</div>
										</div>
										<div
											className="col-12 wow fadeIn"
											data-wow-delay="0.5s"
										>
											<div className="feature-box border rounded p-4">
												<i className="fa fa-check fa-3x text-primary mb-3"></i>
												<h4 className="mb-3">
													{t(
														'home.whyUs.items.professionals.title',
													)}
												</h4>
												<p className="mb-3">
													{t(
														'home.whyUs.items.professionals.desc',
													)}
												</p>
											</div>
										</div>
									</div>
								</div>
								<div
									className="col-md-6 wow fadeIn"
									data-wow-delay="0.7s"
								>
									<div className="feature-box border rounded p-4">
										<i className="fa fa-check fa-3x text-primary mb-3"></i>
										<h4 className="mb-3">
											{t(
												'home.whyUs.items.excellence.title',
											)}
										</h4>
										<p className="mb-3">
											{t(
												'home.whyUs.items.excellence.desc',
											)}
										</p>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			<div className="container-fluid callback my-5 pt-5">
				<div className="container pt-5">
					<div className="row justify-content-center">
						<div className="col-lg-7">
							<div
								className="bg-white border rounded p-4 p-sm-5 wow fadeInUp"
								data-wow-delay="0.5s"
								style={{ color: '#555' }}
							>
								<div
									className="text-center mx-auto wow fadeInUp"
									data-wow-delay="0.1s"
									style={{ maxWidth: '600px' }}
								>
									<p className="d-inline-block border rounded text-primary fw-semi-bold py-1 px-3">
										{t('home.form.badge')}
									</p>
									<h3 className="mb-5">
										{t('home.form.title')}
									</h3>
								</div>
								<form
									className="row g-3"
									id="meuFormulario"
									data-form
								>
									<div className="col-sm-6">
										<div className="form-floating">
											<input
												type="text"
												className="form-control"
												name="nome"
												id="name"
												placeholder="Your Name"
												data-form-input
												required
											/>
											<label htmlFor="name">
												{t('home.form.name')}
											</label>
										</div>
									</div>
									<div className="col-sm-6">
										<div className="form-floating">
											<input
												type="email"
												className="form-control"
												name="email"
												id="mail"
												placeholder="Your Email"
												data-form-input
												required
											/>
											<label htmlFor="mail">
												{t('home.form.email')}
											</label>
										</div>
									</div>
									<div className="col-sm-6">
										<div className="form-floating">
											<input
												type="text"
												className="form-control"
												id="mobile"
												name="tel"
												placeholder="Your Mobile"
												data-form-input
												required
											/>
											<label htmlFor="mobile">
												{t('home.form.phone')}
											</label>
										</div>
									</div>
									<div className="col-sm-6">
										<div className="form-floating">
											<select
												name="plano"
												required
												name="ramo"
												id="ramo"
												data-form-input
												className="form-select"
											>
												<option value="" disabled selected>
													{t('home.form.selectRamo')}
												</option>
												<option value="Equipamentos">
													{t('home.form.options.equipamentos')}
												</option>
												<option value="Consumíveis">
													{t('home.form.options.consumiveis')}
												</option>
												<option value="Medicamentos">
													{t('home.form.options.medicamentos')}
												</option>
												<option value="Mobiliário Hospitalar">
													{t('home.form.options.mobiliario')}
												</option>
											</select>
											<label htmlFor="ramo">
												{t('home.form.ramoLabel')}
											</label>
										</div>
									</div>
									<div className="col-12">
										<div className="form-floating">
											<input
												type="text"
												className="form-control"
												name="nif"
												id="nif"
												placeholder="Your's Entreprises NIF"
												data-form-input
											/>
											<label htmlFor="nif">
												{t('home.form.nif')}
											</label>
										</div>
									</div>
									<div className="col-12">
										<div className="form-floating">
											<textarea
												className="form-control"
												name="mensagem"
												placeholder="Leave a message here"
												id="message"
												style={{ height: '100px' }}
												data-form-input
												required
											></textarea>
											<label htmlFor="message">
												{t('home.form.message')}
											</label>
										</div>
									</div>
									<div className="col-12">
										<div
											className="g-recaptcha"
											data-sitekey="6LdnkuIrAAAAAInUpV9pby6Hwa3i3-wdqWOrhdL9"
										></div>
									</div>
									<div className="col-12 text-center">
										<button
											className="btn btn-primary w-100 py-3"
											data-form-btn
											onclick="orcamentoForm()"
											type="button"
											disabled
										>
											{t('home.form.submit')}
										</button>
									</div>
								</form>
							</div>
						</div>
					</div>
				</div>
			</div>

			<div className="container-fluid my-5 pt-5" id="ramos">
				<div className="container pt-5">
					<div
						className="text-center mx-auto wow fadeInUp"
						data-wow-delay="0.1s"
						style={{ maxWidth: '600px' }}
					>
						<p className="d-inline-block border rounded text-primary fw-semi-bold py-1 px-3">
							{t('home.areas.badge')}
						</p>
						<h3 className="mb-5">{t('home.areas.title')}</h3>
					</div>
					<div className="row justify-content-center">
						<div className="col-sm-6 col-md-3 mb-2">
							<div className="card">
								<div className="card__img">
									<img
										src="/img/areas/medicamentos.png"
										alt=""
									/>
								</div>
								<div className="card__subtitle">
									{t('home.areas.subtitle')}
								</div>
								<div className="card__wrapper">
									<a
										href="/medicamentos/"
										className="card__title"
									>
										{t('home.form.options.medicamentos')}
									</a>
								</div>
							</div>
						</div>
						<div className="col-sm-6 col-md-3 mb-2">
							<div className="card">
								<div className="card__img">
									<img
										src="/img/areas/equipamentos.png"
										alt=""
									/>
								</div>
								<div className="card__subtitle">
									{t('home.areas.subtitle')}
								</div>
								<div className="card__wrapper">
									<a
										href="/equipamentos/"
										className="card__title"
									>
										{t('home.form.options.equipamentos')}
									</a>
								</div>
							</div>
						</div>
						<div className="col-sm-6 col-md-3 mb-2">
							<div className="card">
								<div className="card__img">
									<img
										src="/img/areas/consumiveis.png"
										alt=""
									/>
								</div>
								<div className="card__subtitle">
									{t('home.areas.subtitle')}
								</div>
								<div className="card__wrapper">
									<a
										href="/consumiveis/"
										className="card__title"
									>
										{t('home.form.options.consumiveis')}
									</a>
								</div>
							</div>
						</div>
						<div className="col-sm-6 col-md-3 mb-2">
							<div className="card">
								<div className="card__img">
									<img
										src="/img/areas/mobiliario.png"
										alt=""
									/>
								</div>
								<div className="card__subtitle">
									{t('home.areas.subtitle')}
								</div>
								<div className="card__wrapper">
									<a
										href="/mobiliario_escritorio/"
										className="card__title"
									>
										{t('home.form.options.mobiliario')}
									</a>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}
