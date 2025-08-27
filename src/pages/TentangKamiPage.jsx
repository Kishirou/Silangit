const TentangKamiPage = () => {
  return (
    <div className="container my-5">
      <h1 className="text-center mb-4 fw-bold">TENTANG KAMI</h1>
      <img src="src/assets/img/bumdes-profile.jpg" alt="BUMDes" className="img-fluid rounded shadow" />

      <div className="mt-4">
        <h2 style={{color: '#397D54'}}>Sejarah BUMDes</h2>
        <p className="text-justify">
          Badan Usaha Milik Desa (BUMDes) Desa Tlogorejo didirikan untuk meningkatkan 
          kesejahteraan ekonomi desa. BUMDes didirikan dari kemandirian masyarakat 
          desa dalam mengelola potensi ekonomi lokal. Dengan dukungan pemerintah desa dan partisipasi 
          aktif masyarakat, BUMDes terus berkembang menjadi motor penggerak 
          ekonomi desa yang berkelanjutan.
        </p>
      </div>

      <div className="mt-5">
        <h2 style={{color: '#397D54'}}>Visi dan Misi</h2>
        <div className="row">
          <div className="col-md-6">
            <h4>Visi</h4>
            <p className="text-justify">
              Menjadi BUMDes yang mandiri, profesional, dan berkelanjutan 
              dalam meningkatkan kesejahteraan ekonomi masyarakat desa 
              melalui pengembangan potensi lokal.
            </p>
          </div>
          <div className="col-md-6">
            <h4>Misi</h4>
            <ul>
              <li>Meningkatkan perekonomian Desa dengan memberdayakan masyarakat dan Mengembangkan potensi desa</li>
              <li>Meningkatkan kesejahteraan masyarakat Desa dengan melibatkan masyarakat dalam kegiatan unit usaha BUM Desa dan pengembangan usaha ekonomi ekonomi produktif melalui kerja sama usaha.</li>
              <li>Menjalin kerjasama dan jaringan dengan semua pihak dalam pengembangan Usaha BUM Desa baik Negeri maupun swasta.</li>
              <li>Meningkatkan Penerimaan Pendapatan Asli Desa (PAD) melaui kegiatan Usaha BUM Desa.</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-5">
        <h2 style={{color: '#397D54'}}>Unit Usaha</h2>
        <p className="text-justify">
          BUMDes kami mengelola berbagai unit usaha yang meliputi:
        </p>
        <div className="row mt-3">
          <div className="col-md-4">
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title" style={{color: '#397D54'}}>Usaha Perdagangan</h5>
                <p className="card-text">Pengelolaan toko sembako dan kebutuhan pokok masyarakat desa.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title" style={{color: '#397D54'}}>Usaha Simpan Pinjam</h5>
                <p className="card-text">Layanan keuangan mikro untuk mendukung usaha masyarakat desa.</p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title" style={{color: '#397D54'}}>Pengelolaan Wisata</h5>
                <p className="card-text">Pengembangan dan pengelolaan objek wisata desa yang berkelanjutan.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5">
        <h2 style={{color: '#397D54'}}>Struktur Organisasi</h2>
        <div className="text-center">
          <img src="src/assets/img/Struktur-BUMDES.png" alt="BUMDes Sekar Arum Tlogorejo" className="img-fluid rounded" />
        </div>
        <p className="text-justify">
          BUMDes dipimpin oleh Direktur yang bertanggung jawab kepada 
          Penasihat dan Pengawas. Struktur organisasi terdiri dari:
        </p>
        <ul>
          <li><strong>Penasihat:</strong> Kepala Desa</li>
          <li><strong>Pengawas:</strong> Yusuf Ardhi, Dwi Ardhi Arnanto, M. Miftakhul Fuat, Arif Nurul Huda</li>
          <li><strong>Direktur:</strong> Wikan Sadhewo</li>
          <li><strong>Sekretaris:</strong> Septa Adhi Nugroho</li>
          <li><strong>Bendahara:</strong> Yuli Puji Hastuti</li>
          <li><strong>Unit Wisata</strong></li>
          <li><strong>Unit Jasa</strong></li>
          <li><strong>Unit Perdagangan</strong></li>
        </ul>
      </div>


      <div className="mt-5">
        <h2 style={{color: '#397D54'}}>Kontak dan Informasi</h2>
        <div className="row">
          <div className="col-md-6">
            <h5>Alamat Kantor</h5>
            <p className="text-justify">
              Kantor Desa Tlogorejo<br/>
              Desa Tlogorejo<br/>
              Kecamatan Watuanten<br/>
              Kabupaten Magelang
            </p>
          </div>
          <div className="col-md-6">
            <h5>Kontak</h5>
            <p className="text-justify">
              Telepon: [Nomor Telepon]<br/>
              Email: [Email BUMDes]<br/>
              Website: https://www.desatlogorejo.magelangkab.go.id/First<br/>
              Instagram: [Akun Instagram]
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TentangKamiPage;