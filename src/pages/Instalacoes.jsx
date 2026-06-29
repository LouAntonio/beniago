import { useTranslation } from 'react-i18next';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function Instalacoes() {
	const { t } = useTranslation();
	useDocumentTitle(t('instalacoes.title') + ' | Beniago Internacional');

	const officeImages = [
		'/img/galeria/1.jpg',
		'/img/galeria/2.jpg',
		'/img/galeria/1.jpg',
		'/img/galeria/2.jpg',
	];

	const warehouseImages = [
		'/img/galeria/2.jpg',
		'/img/galeria/1.jpg',
		'/img/galeria/2.jpg',
		'/img/galeria/1.jpg',
	];

	return (
		<>
			<div
				className="container-fluid page-header mb-5 wow fadeIn"
				data-wow-delay="0.1s"
			>
				<div className="container">
					<h1 className="display-3 mb-4 animated slideInDown">
						{t('instalacoes.title')}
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
								{t('instalacoes.title')}
							</li>
						</ol>
					</nav>
				</div>
			</div>

			<div className="container-xxl py-5">
				<div className="container">
					<div
						className="text-center mx-auto wow fadeInUp"
						data-wow-delay="0.1s"
						style={{ maxWidth: '600px' }}
					>
						<p className="d-inline-block border rounded text-primary fw-semi-bold py-1 px-3">
							{t('instalacoes.badge')}
						</p>
					</div>

					<div className="row justify-content-center mb-4">
						<div className="col-lg-8 text-center">
							<div className="section-title">
								<div className="divider mx-auto my-4"></div>
							</div>
						</div>
					</div>

					<div className="row mb-5">
						<div className="col-12">
							<h3 className="mb-4" style={{ color: '#c29d53' }}>
								<i className="bi bi-building me-2"></i>
								{t('instalacoes.office')}
							</h3>
							<p className="mb-4 text-muted">
								{t('instalacoes.officeDesc')}
							</p>
						</div>
						{officeImages.map((src, i) => (
							<div
								className="col-lg-3 col-md-6 col-sm-6 mb-4"
								key={`office-${i}`}
							>
								<div className="card border-0 shadow-sm">
									<img
										src={src}
										alt={`${t('instalacoes.office')} ${i + 1}`}
										className="card-img-top"
										style={{
											height: '200px',
											objectFit: 'cover',
										}}
									/>
								</div>
							</div>
						))}
					</div>

					<div className="row">
						<div className="col-12">
							<h3 className="mb-4" style={{ color: '#c29d53' }}>
								<i className="bi bi-shop me-2"></i>
								{t('instalacoes.warehouse')}
							</h3>
							<p className="mb-4 text-muted">
								{t('instalacoes.warehouseDesc')}
							</p>
						</div>
						{warehouseImages.map((src, i) => (
							<div
								className="col-lg-3 col-md-6 col-sm-6 mb-4"
								key={`warehouse-${i}`}
							>
								<div className="card border-0 shadow-sm">
									<img
										src={src}
										alt={`${t('instalacoes.warehouse')} ${i + 1}`}
										className="card-img-top"
										style={{
											height: '200px',
											objectFit: 'cover',
										}}
									/>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</>
	);
}
