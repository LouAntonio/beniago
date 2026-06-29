import { useTranslation } from 'react-i18next';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function Instalacoes() {
	const { t } = useTranslation();
	useDocumentTitle(t('instalacoes.title') + ' | Beniago Internacional');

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

					<div className="row g-5 mt-3">
						<div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s">
							<h3 className="mb-3">{t('instalacoes.office')}</h3>
							<p className="mb-4">{t('instalacoes.officeDesc')}</p>
							<div className="row g-3">
								<div className="col-6">
									<img
										src="/img/galeria/1.jpg"
										alt={t('instalacoes.office')}
										className="img-fluid rounded"
									/>
								</div>
								<div className="col-6">
									<img
										src="/img/galeria/2.jpg"
										alt={t('instalacoes.office')}
										className="img-fluid rounded"
									/>
								</div>
								<div className="col-12">
									<img
										src="/img/galeria/2.jpg"
										alt={t('instalacoes.office')}
										className="img-fluid rounded"
									/>
								</div>
							</div>
						</div>

						<div className="col-lg-6 wow fadeInUp" data-wow-delay="0.3s">
							<h3 className="mb-3">{t('instalacoes.warehouse')}</h3>
							<p className="mb-4">{t('instalacoes.warehouseDesc')}</p>
							<div className="row g-3">
								<div className="col-12">
									<img
										src="/img/galeria/2.jpg"
										alt={t('instalacoes.warehouse')}
										className="img-fluid rounded"
									/>
								</div>
								<div className="col-6">
									<img
										src="/img/galeria/1.jpg"
										alt={t('instalacoes.warehouse')}
										className="img-fluid rounded"
									/>
								</div>
								<div className="col-6">
									<img
										src="/img/galeria/1.jpg"
										alt={t('instalacoes.warehouse')}
										className="img-fluid rounded"
									/>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}
