import { useTranslation } from 'react-i18next';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function Sobre() {
	const { t } = useTranslation();
	useDocumentTitle(t('sobre.title') + ' | Beniago Internacional');

	return (
		<>
			<div
				className="container-fluid page-header mb-5 wow fadeIn"
				data-wow-delay="0.1s"
			>
				<div className="container">
					<h1 className="display-3 mb-4 animated slideInDown">
						{t('sobre.title')}
					</h1>
					<nav aria-label="breadcrumb animated slideInDown">
						<ol className="breadcrumb mb-0">
							<li className="breadcrumb-item">
								<a href="/">{t('breadcrumb.home')}</a>
							</li>
							<li
								className="breadcrumb-item active"
								aria-current="page"
							>
								{t('sobre.title')}
							</li>
						</ol>
					</nav>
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
								{t('sobre.badge')}
							</p>
							<h1 className="display-5 mb-4">
								{t('sobre.subtitle')}
							</h1>
							<p className="mb-4">{t('sobre.desc1')}</p>
							<p className="mb-4">{t('sobre.desc2')}</p>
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

			<div className="container-xxl py-5 d-none">
				<div className="container">
					<div
						className="text-center mx-auto wow fadeInUp"
						data-wow-delay="0.1s"
						style={{ maxWidth: '600px' }}
					>
						<p className="d-inline-block border rounded text-primary fw-semi-bold py-1 px-3">
							A Nossa Equipa
						</p>
					</div>
					<div className="row g-4">
						<div
							className="col-lg-3 col-md-6 wow fadeInUp"
							data-wow-delay="0.1s"
						>
							<div className="team-item">
								<img
									className="img-fluid rounded"
									src="/img/team/1.jpg"
								/>
								<div className="team-text">
									<h6 className="mb-0 text-center ">
										Daniel Botuá
										<br />
										Secretário
									</h6>
									<div className="team-social d-flex"></div>
								</div>
							</div>
						</div>
						<div
							className="col-lg-3 col-md-6 wow fadeInUp"
							data-wow-delay="0.1s"
						>
							<div className="team-item">
								<img
									className="img-fluid rounded"
									src="/img/team/2.jpg"
								/>
								<div className="team-text">
									<h6 className="mb-0 text-center ">
										Lucas Mendes
										<br />
										Auxiliar Administrativo
									</h6>
									<div className="team-social d-flex"></div>
								</div>
							</div>
						</div>
						<div
							className="col-lg-3 col-md-6 wow fadeInUp"
							data-wow-delay="0.1s"
						>
							<div className="team-item">
								<img
									className="img-fluid rounded"
									src="/img/team/3.jpg"
								/>
								<div className="team-text">
									<h6 className="mb-0 text-center ">
										José João
										<br />
										Técnico de Montagem
									</h6>
									<div className="team-social d-flex"></div>
								</div>
							</div>
						</div>
						<div
							className="col-lg-3 col-md-6 wow fadeInUp"
							data-wow-delay="0.1s"
						>
							<div className="team-item">
								<img
									className="img-fluid rounded"
									src="/img/team/4.jpg"
								/>
								<div className="team-text">
									<h6 className="mb-0 text-center ">
										Yuri Agistonho
										<br />
										Chefe de Logística
									</h6>
									<div className="team-social d-flex"></div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}
