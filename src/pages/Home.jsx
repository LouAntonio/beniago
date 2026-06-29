import useDocumentTitle from '../hooks/useDocumentTitle';

export default function Home() {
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
											<h1 className="display-4 mb-4 animated slideInDown d-none">
												O seu Parceiro de Confiança
											</h1>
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
												Saiba Mais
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
						<span className="visually-hidden">Anterior</span>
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
						<span className="visually-hidden">Seguinte</span>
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
								BENIAGO INTERNACIONAL
							</p>
							<h1 className="display-5 mb-4">
								O seu Parceiro de Confiança
							</h1>
							<p className="mb-4">
								A Beniago Internacional é uma empresa sediada em
								Angola e que está preparada e qualificada na
								área da saúde , Integramos profissionais que
								reúnem qualificação comprovada , experiencia que
								lhes confere senioridade e qualidade técnica ,
								em diversas áreas técnicas.
							</p>
							<p className="mb-4">
								Aos nossos clientes proporcionamos um serviço de
								grande profissionalismo , cujo objetivo
								principal se centra na qualidade e na segurança.
							</p>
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
											Missão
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
											Visão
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
											Valores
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
										<p>
											Nossa missão é de oferecer soluções
											inovadoras e personalizadas para as
											necessidades dos nossos clientes,
											atuando com ética e responsabilidade
											social, e ser a escolha preferencial
											dos clientes que buscam serviços de
											alta qualidade.
										</p>
									</div>
									<div
										className="tab-pane fade"
										id="nav-mission"
										role="tabpanel"
										aria-labelledby="nav-mission-tab"
									>
										<p>
											Nossa visão é que possamos ser
											reconhecidos como uma empresa líder
											em qualidade, ser um empregador de
											referência, oferecendo aos nossos
											colaboradores oportunidades de
											crescimento e desenvolvimento
											profissional, e acima de tudo
											contribuir para o desenvolvimento
											sustentável de Angola.
										</p>
									</div>
									<div
										className="tab-pane fade"
										id="nav-vision"
										role="tabpanel"
										aria-labelledby="nav-vision-tab"
									>
										<p>
											<ul>
												<li>Rigor</li>
												<li>Confiança</li>
												<li>Dedicação</li>
												<li>Compromisso</li>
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
											<h4>Produtos de Prestígio</h4>
											<span>
												As marcas mais idóneas do
												mercado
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
											<h4>Equipa Dedicada</h4>
											<span>
												Com paixão e entrega, superamos
												qualquer desafio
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
											<h4>Suporte Garantido</h4>
											<span>
												Estaremos consigo sempre que
												precisar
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
								Clientes Satisfeitos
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
								Projectos Realizados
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
								Funcionários Dedicados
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
								Porquê nos Escolher!
							</p>
							<h3 className="mb-4">
								Algumas razões para escolher nossos serviços
							</h3>
							<p className="mb-4">
								Em nossa organização, acreditamos que existem
								certos elementos fundamentais que nos permitem
								fornecer um serviço excepcional. Estes
								elementos, estão profundamente enraizados em
								tudo o que fazemos. Eles são a força motriz por
								trás de nossa capacidade de atender às suas
								necessidades de maneira eficaz e eficiente, e
								são a razão pela qual continuamos a superar as
								expectativas em todas as vezes
							</p>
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
													Serviços de Qualidade
												</h4>
												<p className="mb-3">
													Nos esforçamos para oferecer
													soluções excepcionais que
													atendem e superam as
													expectativas dos nossos
													clientes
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
													Equipe de Profissionais
												</h4>
												<p className="mb-3">
													Somos capazes de superar
													qualquer desafio e alcançar
													excelência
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
											Excelência Garantida
										</h4>
										<p className="mb-3">
											Você pode confiar em nós para
											entregar resultados de alta
											qualidade em todas as vezes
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
										Fale Connosco
									</p>
									<h3 className="mb-5">
										Precisa de um Orçamento? Fale Connosco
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
											<label htmlFor="name">Nome</label>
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
											<label htmlFor="mail">Email</label>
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
												Telefone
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
												<option
													value=""
													disabled
													selected
												>
													Selecione o Ramo
												</option>
												<option value="Equipamentos">
													Equipamentos
												</option>
												<option value="Consumíveis">
													Consumíveis
												</option>
												<option value="Medicamentos">
													Medicamentos
												</option>
												<option value="Mobiliário Hospitalar">
													Mobiliário Hospitalar
												</option>
											</select>
											<label htmlFor="ramo">Ramo</label>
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
											<label htmlFor="nif">NIF</label>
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
												Mensagem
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
											Enviar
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
							Áreas de Negócio
						</p>
						<h3 className="mb-5">
							Conheça nossos áreas de atuação
						</h3>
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
								<div className="card__subtitle">Ramo</div>
								<div className="card__wrapper">
									<a
										href="/medicamentos/"
										className="card__title"
									>
										Medicamentos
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
								<div className="card__subtitle">Ramo</div>
								<div className="card__wrapper">
									<a
										href="/equipamentos/"
										className="card__title"
									>
										Equipamentos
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
								<div className="card__subtitle">Ramo</div>
								<div className="card__wrapper">
									<a
										href="/consumiveis/"
										className="card__title"
									>
										Consumíveis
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
								<div className="card__subtitle">Ramo</div>
								<div className="card__wrapper">
									<a
										href="/mobiliario_escritorio/"
										className="card__title"
									>
										Mobiliário Hospitalar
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
