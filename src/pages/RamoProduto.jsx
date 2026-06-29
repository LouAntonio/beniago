export default function RamoProduto({ titulo, descricao }) {
	return (
		<>
			<div
				className="container-fluid page-header mb-5 wow fadeIn"
				data-wow-delay="0.1s"
			>
				<div className="container">
					<h1 className="display-3 mb-4 animated slideInDown">
						{titulo}
					</h1>
					<nav aria-label="breadcrumb animated slideInDown">
						<ol className="breadcrumb mb-0">
							<li className="breadcrumb-item">
								<a href="/">Home</a>
							</li>
							<li className="breadcrumb-item">
								<a href="/#ramos">Áreas de Negócio</a>
							</li>
							<li
								className="breadcrumb-item active"
								aria-current="page"
							>
								{titulo}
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
								{titulo}
							</p>
							<p className="mb-4">{descricao}</p>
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
											em aualidade, ser um empregador de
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
												<li>Comprometimento</li>
											</ul>
										</p>
									</div>
								</div>
							</div>
						</div>
					</div>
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
							Galeria
						</p>
					</div>
					<div className="row galeria">
						<div className="grelhaGaleria">
							<div className="alto">
								<img src="/img/galeria/1.jpg" alt="" />
							</div>
							<div className="largo">
								<img src="/img/galeria/2.jpg" alt="" />
							</div>
							<div className="alto">
								<img src="/img/galeria/1.jpg" alt="" />
							</div>
							<div className="largo">
								<img src="/img/galeria/2.jpg" alt="" />
							</div>
							<div className="grande">
								<img src="/img/galeria/2.jpg" alt="" />
							</div>
							<div className="grande">
								<img src="/img/galeria/2.jpg" alt="" />
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}
