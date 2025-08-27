const PeraturanDesaPage = () => {
  return (
    <div className="container my-5">
      <h1 className="text-center mb-4">Peraturan Desa</h1>
      
      <div className="alert alert-info" role="alert">
        <h4 className="alert-heading">Informasi Penting</h4>
        <p className="mb-0">
          Halaman ini berisi kumpulan peraturan desa yang berlaku. Setiap peraturan 
          dapat diunduh dalam format PDF untuk dipelajari lebih lanjut.
        </p>
      </div>

      <div className="mt-5">
        <h2 style={{color: '#397D54'}}>Peraturan Desa No. 2 Tahun 2019</h2>
        <h5 className="text-secondary mb-3">Tentang Kewenangan Berdasarkan Hak Asal Usul dan Kewenangan Lokal Berskala Desa</h5>
        <p className="text-justify">
          Peraturan ini mengatur kewenangan desa berdasarkan hak asal usul dan kewenangan lokal berskala desa. 
          Peraturan ini diterbitkan untuk memberikan landasan hukum bagi pengelolaan kewenangan desa dan memastikan bahwa pengambilan keputusan di tingkat desa sesuai dengan norma dan peraturan yang berlaku.
        </p>
        <div className="mt-3">
          <a 
            href="/pdf/PERDES-HAK-ASAL-USUL-DESA.pdf" 
            className="btn me-2"
            style={{backgroundColor: '#397D54', borderColor: '#397D54', color: 'white'}}
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fas fa-download me-2"></i>
            Download PDF
          </a>
          <small className="text-muted">Ukuran file: 5.7 MB | Ditetapkan: 4 Maret 2019</small>
        </div>
      </div>

      <div className="mt-5">
        <h2 style={{color: '#397D54'}}>Peraturan Desa No. 3 Tahun 2020</h2>
        <h5 className="text-secondary mb-3">Tentang Pelestarian Lingkungan Hidup Desa</h5>
        <p className="text-justify">
          Peraturan ini mengatur tentang pelestarian lingkungan hidup di Desa Tlogorejo. 
          Melalui peraturan ini, desa berupaya menjaga kualitas lingkungan yang semakin menurun dengan melibatkan partisipasi aktif masyarakat dalam pelestarian alam. 
          Peraturan ini juga berfokus pada perlindungan lingkungan hidup agar generasi sekarang dan yang akan datang dapat menikmati lingkungan yang sehat dan lestari.
        </p>
        <div className="mt-3">
          <a 
            href="/pdf/Perdes-Pelestarian-Lingkungan-Hidup.pdf" 
            className="btn me-2"
            style={{backgroundColor: '#397D54', borderColor: '#397D54', color: 'white'}}
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fas fa-download me-2"></i>
            Download PDF
          </a>
          <small className="text-muted">Ukuran file: 3.4 MB | Ditetapkan: 12 Mei 2020</small>
        </div>
      </div>

      <div className="mt-5 p-4 bg-light rounded">
        <h3 style={{color: '#397D54'}}>Informasi Tambahan</h3>
        <p className="text-justify mb-2">
          <strong>Masa Berlaku:</strong> Semua peraturan desa di atas berlaku sejak 
          tanggal ditetapkan dan akan terus berlaku hingga dicabut atau diganti 
          dengan peraturan yang baru.
        </p>
        <p className="text-justify mb-2">
          <strong>Konsultasi:</strong> Untuk konsultasi mengenai peraturan desa, 
          masyarakat dapat menghubungi Kantor Desa pada jam kerja atau melalui 
          kontak yang tersedia di website resmi desa.
        </p>
        <p className="text-justify mb-0">
          <strong>Saran dan Masukan:</strong> Pemerintah desa menerima saran dan 
          masukan dari masyarakat untuk perbaikan peraturan desa yang ada atau 
          penyusunan peraturan baru sesuai kebutuhan masyarakat.
        </p>
      </div>
    </div>
  );
};

export default PeraturanDesaPage;