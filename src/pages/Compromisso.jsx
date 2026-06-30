import { useTranslation } from 'react-i18next';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function Compromisso() {
	const { t } = useTranslation();
	useDocumentTitle(t('compromisso.title') + ' | Beniago Internacional');

	return (
		<>
			<div
				className="container-fluid page-header mb-5 wow fadeIn"
				data-wow-delay="0.1s"
			>
				<div className="container">
					<h1 className="display-3 mb-4 animated slideInDown">
						{t('compromisso.title')}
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
								{t('compromisso.title')}
							</li>
						</ol>
					</nav>
				</div>
			</div>

			<div className="container-xxl py-5">
				<div className="container">
					<div className="row g-4 align-items-end mb-4">
						<div
							className="col-12 wow fadeInUp"
							data-wow-delay="0.3s"
						>
							<p className="d-inline-block border rounded text-primary fw-semi-bold py-1 px-3">
								{t('compromisso.badge')}
							</p>
							<h1 className="display-5 mb-4">
								{t('compromisso.subtitle')}
							</h1>
							<p className="mb-4">{t('compromisso.desc')}</p>
							<div className="mt-5 pt-3">
								<h5 className="fw-bold mb-1">{t('compromisso.signature')}</h5>
								<p className="text-muted mb-0">{t('compromisso.role')}</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}
