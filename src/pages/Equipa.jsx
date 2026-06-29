import { useTranslation } from 'react-i18next';
import useDocumentTitle from '../hooks/useDocumentTitle';

const members = [
	{ img: '/img/team/1.jpg', nameKey: 'equipa.members.0.name', roleKey: 'equipa.members.0.role' },
	{ img: '/img/team/2.jpg', nameKey: 'equipa.members.1.name', roleKey: 'equipa.members.1.role' },
	{ img: '/img/team/3.jpg', nameKey: 'equipa.members.2.name', roleKey: 'equipa.members.2.role' },
	{ img: '/img/team/4.jpg', nameKey: 'equipa.members.3.name', roleKey: 'equipa.members.3.role' },
	{ img: '/img/team/5.jpg', nameKey: 'equipa.members.4.name', roleKey: 'equipa.members.4.role' },
];

export default function Equipa() {
	const { t } = useTranslation();
	useDocumentTitle(t('equipa.title') + ' | Beniago Internacional');

	return (
		<>
			<div
				className="container-fluid page-header mb-5 wow fadeIn"
				data-wow-delay="0.1s"
			>
				<div className="container">
					<h1 className="display-3 mb-4 animated slideInDown">
						{t('equipa.title')}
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
								{t('equipa.title')}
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
							{t('equipa.badge')}
						</p>
						<h3 className="mb-5">{t('equipa.subtitle')}</h3>
					</div>

					<div className="row g-4">
						{members.map((member, index) => (
							<div
								key={index}
								className="col-lg-3 col-md-6 wow fadeInUp"
								data-wow-delay={`${0.1 * (index + 1)}s`}
							>
								<div className="team-item">
									<img
										className="img-fluid rounded"
										src={member.img}
										alt={t(member.nameKey)}
									/>
									<div className="team-text">
										<h6 className="mb-0 text-center">
											{t(member.nameKey)}
											<br />
											{t(member.roleKey)}
										</h6>
									</div>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</>
	);
}
