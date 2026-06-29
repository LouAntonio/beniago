import { useTranslation } from 'react-i18next';

export default function Footer() {
	const { t } = useTranslation();
	const year = new Date().getFullYear();

	return (
		<>
			<footer
				className="container-fluid text-light footer mt-5 py-5 wow fadeIn"
				data-wow-delay="0.1s"
			>
				<div className="container py-5">
					<div className="row g-5">
						<div className="col-12 text-center">
							<p>{t('footer.headquarters')}</p>
							<img
								src="/img/flags/ao.png"
								style={{
									display: 'inline-block',
									height: '35px',
									marginTop: '-15px',
								}}
							/>
							<p className="mb-2">
								<i className="fa fa-map-marker-alt me-3"></i>
								{t('footer.address')}
							</p>
						</div>
					</div>
				</div>
			</footer>

			<div className="container-fluid copyright py-4">
				<div className="container text-center">
					<p>
						&copy;{' '}
						<a className="" href="#">
							Beniago Internacional
						</a>{' '}
						{year} - {t('footer.copyright')}
					</p>
					<p>
						{t('footer.developedBy')}{' '}
						<a href="https://www.louantonio.me/" target="_blank">
							Lourenço António
						</a>
					</p>
				</div>
			</div>

			<a
				href="#"
				className="btn btn-lg btn-primary btn-lg-square rounded-circle back-to-top"
			>
				<i className="bi bi-arrow-up"></i>
			</a>

		</>
	);
}
