export default function Parceiros() {
  return (
    <>
      <div className="container-fluid page-header mb-5 wow fadeIn" data-wow-delay="0.1s">
        <div className="container">
          <h1 className="display-3 mb-4 animated slideInDown">Parceiros</h1>
          <nav aria-label="breadcrumb animated slideInDown">
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item"><a href="/">Home</a></li>
              <li className="breadcrumb-item active" aria-current="page">Parceiros</li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="container-fluid my-5 pt-5" id="ramos">
        <div className="container pt-5">
          <div className="text-center mx-auto wow fadeInUp" data-wow-delay="0.1s" style={{maxWidth: '600px'}}>
            <p className="d-inline-block border rounded text-primary fw-semi-bold py-1 px-3">Nossos Parceiros</p>
            <h3 className="mb-1">Conheça nossos Parceiros de negócio</h3>
            <p className="mb-5">Asseguramos a excelência dos produtos que comercializamos tambem pelas parcerias que estabelecemos criteriosamente com as mais prestigiadas e idóneas Empresas Multinacionais que se encontram nos mais elevados patamares no que respeita a Investigação e Desenvolvimento.</p>
          </div>
          <div className="row justify-content-center">
            <div className="col-sm-6 col-md-3 mb-3">
              <div className="card">
                <div className="card__img">
                  <img src="/img/parceiros/origin.png" alt="" />
                </div>
                <div className="card__subtitle">Parceiro</div>
                <div className="card__wrapper">
                  <a href="#" className="card__title">ORIGIN PHARMA</a>
                </div>
              </div>
            </div>
            <div className="col-sm-6 col-md-3 mb-3">
              <div className="card">
                <div className="card__img">
                  <img src="/img/parceiros/biobase.png" alt="" />
                </div>
                <div className="card__subtitle">Parceiro</div>
                <div className="card__wrapper">
                  <a href="#" className="card__title">BIOBASE</a>
                </div>
              </div>
            </div>
            <div className="col-sm-6 col-md-3 mb-3">
              <div className="card">
                <div className="card__img">
                  <img src="/img/parceiros/bv.png" alt="" />
                </div>
                <div className="card__subtitle">Parceiro</div>
                <div className="card__wrapper">
                  <a href="#" className="card__title">BASTOS VIEGAS</a>
                </div>
              </div>
            </div>
            <div className="col-sm-6 col-md-3 mb-3">
              <div className="card">
                <div className="card__img">
                  <img src="/img/parceiros/basi.png" alt="" />
                </div>
                <div className="card__subtitle">Parceiro</div>
                <div className="card__wrapper">
                  <a href="#" className="card__title">BASI</a>
                </div>
              </div>
            </div>
            <div className="col-sm-6 col-md-3 mb-3">
              <div className="card">
                <div className="card__img">
                  <img src="/img/parceiros/labesfal.png" alt="" />
                </div>
                <div className="card__subtitle">Parceiro</div>
                <div className="card__wrapper">
                  <a href="#" className="card__title">LABESFAL</a>
                </div>
              </div>
            </div>
            <div className="col-sm-6 col-md-3 mb-3">
              <div className="card">
                <div className="card__img">
                  <img src="/img/parceiros/mindray.png" alt="" />
                </div>
                <div className="card__subtitle">Parceiro</div>
                <div className="card__wrapper">
                  <a href="#" className="card__title">MINDRAY</a>
                </div>
              </div>
            </div>
            <div className="col-sm-6 col-md-3 mb-3">
              <div className="card">
                <div className="card__img">
                  <img src="/img/parceiros/teuto.png" alt="" />
                </div>
                <div className="card__subtitle">Parceiro</div>
                <div className="card__wrapper">
                  <a href="#" className="card__title">TEUTO</a>
                </div>
              </div>
            </div>
            <div className="col-sm-6 col-md-3 mb-3">
              <div className="card">
                <div className="card__img">
                  <img src="/img/parceiros/top_gloves.png" alt="" />
                </div>
                <div className="card__subtitle">Parceiro</div>
                <div className="card__wrapper">
                  <a href="#" className="card__title">TOP GLOVES</a>
                </div>
              </div>
            </div>
            <div className="col-sm-6 col-md-3 mb-3">
              <div className="card">
                <div className="card__img">
                  <img src="/img/parceiros/bensaude.png" alt="" />
                </div>
                <div className="card__subtitle">Parceiro</div>
                <div className="card__wrapper">
                  <a href="#" className="card__title">BENSAÚDE</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
