import { useTranslation } from 'react-i18next';
import useDocumentTitle from '../hooks/useDocumentTitle';

const parceiros = [
	{ img: '/img/parceiros/origin.png', nome: 'ORIGIN PHARMA' },
	{ img: '/img/parceiros/biobase.png', nome: 'BIOBASE' },
	{ img: '/img/parceiros/bv.png', nome: 'BASTOS VIEGAS' },
	{ img: '/img/parceiros/basi.png', nome: 'BASI' },
	{ img: '/img/parceiros/labesfal.png', nome: 'LABESFAL' },
	{ img: '/img/parceiros/mindray.png', nome: 'MINDRAY' },
	{ img: '/img/parceiros/top_gloves.png', nome: 'TOP GLOVES' },
	{ img: '/img/parceiros/bensaude.png', nome: 'BENSAÚDE' },
	{ img: '/img/parceiros/rz medizintechnik.png', nome: 'RZ MEDIZINTECHNIK' },
	{ img: '/img/parceiros/fujifilm.png', nome: 'FUJIFILM' },
	{ img: '/img/parceiros/lifotronic.png', nome: 'LIFOTRONIC' },
	{ img: '/img/parceiros/schiller medical.png', nome: 'SCHILLER MEDICAL' },
	{ img: '/img/parceiros/sms.png', nome: 'SMS' },
	{ img: '/img/parceiros/medtronic.png', nome: 'MEDTRONIC' },
	{ img: '/img/parceiros/meril.png', nome: 'MERIL' },
];

export default function Parceiros() {
	const { t } = useTranslation();
	useDocumentTitle(t('parceiros.title') + ' | Beniago Internacional');

	return (
		<>
			<div
				className="container-fluid page-header mb-5 wow fadeIn"
				data-wow-delay="0.1s"
			>
				<div className="container">
					<h1 className="display-3 mb-4 animated slideInDown">
						{t('parceiros.title')}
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
								{t('parceiros.title')}
							</li>
						</ol>
					</nav>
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
							{t('parceiros.badge')}
						</p>
						<h3 className="mb-1">{t('parceiros.subtitle')}</h3>
						<p className="mb-5">{t('parceiros.desc')}</p>
					</div>
					<div className="row justify-content-center">
						{parceiros.map((p, i) => (
							<div
								key={i}
								className="col-sm-6 col-md-3 mb-3"
							>
								<div className="card">
									<div className="card__img">
										<img src={p.img} alt="" />
									</div>
									<div className="card__subtitle">
										{t('parceiros.label')}
									</div>
									<div className="card__wrapper">
										<a href="#" className="card__title">
											{p.nome}
										</a>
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
