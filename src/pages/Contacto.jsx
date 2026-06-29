import { useTranslation } from 'react-i18next';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function Contacto() {
	const { t } = useTranslation();
	useDocumentTitle(t('contacto.title') + ' | Beniago Internacional');

	return (
		<>
			<div
				className="container-fluid page-header mb-5 wow fadeIn"
				data-wow-delay="0.1s"
			>
				<div className="container">
					<h1 className="display-3 mb-4 animated slideInDown">
						{t('contacto.title')}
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
								{t('contacto.title')}
							</li>
						</ol>
					</nav>
				</div>
			</div>

			<div className="container-xxl py-5">
				<div className="container">
					<div className="row g-5">
						<div
							className="col-lg-6 wow fadeIn"
							data-wow-delay="0.1s"
							style={{ color: '#D8D7C4' }}
						>
							<p className="d-inline-block border rounded text-primary fw-semi-bold py-1 px-3">
								{t('contacto.badge')}
							</p>
							<h3 className="mb-4">{t('contacto.subtitle')}</h3>
							<form id="meuFormulario" data-form>
								<div className="row g-3">
									<div className="col-md-6">
										<div className="form-floating">
											<input
												type="text"
												className="form-control"
												id="name"
												name="nome"
												placeholder={t('contacto.name')}
												data-form-input
												required
											/>
											<label htmlFor="name">
												{t('contacto.name')}
											</label>
										</div>
									</div>
									<div className="col-md-6">
										<div className="form-floating">
											<input
												type="tel"
												className="form-control"
												id="tel"
												name="tel"
												placeholder={t('contacto.phone')}
												data-form-input
												required
											/>
											<label htmlFor="tel">
												{t('contacto.phone')}
											</label>
										</div>
									</div>
									<div className="col-md-12">
										<div className="form-floating">
											<input
												type="email"
												className="form-control"
												id="email"
												name="email"
												placeholder={t('contacto.email')}
												data-form-input
												required
											/>
											<label htmlFor="email">
												{t('contacto.email')}
											</label>
										</div>
									</div>
									<div className="col-12">
										<div className="form-floating">
											<input
												type="text"
												className="form-control"
												id="subject"
												name="assunto"
												placeholder={t(
													'contacto.subject',
												)}
												data-form-input
												required
											/>
											<label htmlFor="subject">
												{t('contacto.subject')}
											</label>
										</div>
									</div>
									<div className="col-12">
										<div className="form-floating">
											<textarea
												className="form-control"
												placeholder={t(
													'contacto.messagePlaceholder',
												)}
												name="mensagem"
												rows="15"
												cols="15"
												id="message"
												style={{ height: '200px' }}
												data-form-input
												required
											></textarea>
											<label htmlFor="message">
												{t('contacto.messageLabel')}
											</label>
										</div>
									</div>
									<div className="col-12">
										<div
											className="g-recaptcha"
											data-sitekey="6LdnkuIrAAAAAInUpV9pby6Hwa3i3-wdqWOrhdL9"
										></div>
									</div>
									<div className="col-12">
										<button
											className="btn btn-primary py-3 px-5"
											type="button"
											data-form-btn
											disabled
											onclick="contactForm()"
										>
											{t('contacto.submit')}
										</button>
									</div>
								</div>
							</form>
						</div>
						<div
							className="col-lg-6 wow fadeIn"
							data-wow-delay="0.5s"
							style={{ minHeight: '450px' }}
						>
							<div className="position-relative rounded overflow-hidden h-100">
								<iframe
									className="position-relative w-100 h-100"
									src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3942.611324187188!2d13.2399589!3d-8.8225351!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1a51f3b4fbeb29c1%3A0xa7d91c75be856fb9!2sR.%20Maj.%20Marcelino%20Dias%2C%20Luanda!5e0!3m2!1spt-PT!2sao!4v1710419129178!5m2!1spt-PT!2sao"
									style={{ border: 0, minHeight: '450px' }}
									allowFullScreen
									aria-hidden="false"
									loading="lazy"
									referrerPolicy="no-referrer-when-downgrade"
								></iframe>
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}
