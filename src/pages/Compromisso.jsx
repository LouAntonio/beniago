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
							<p className="mb-4">{t('compromisso.desc1')}</p>
							<p className="mb-4">{t('compromisso.desc2')}</p>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}
