import "./App.css";
import "./index.css";
import Dashboard from "./components/Dashboard";
import ClassDistribution from "./components/ClassDistribution";
import ModelComparison from "./components/ModelComparison";
import ConfusionMatrix from "./components/ConfusionMatrix";
import ModelNotes from "./components/ModelNotes";
import PredictionForm from "./components/PredictionForm";
function App() {
  return (
    <div className="app">
      <header className="navbar">
        <div className="logo">
          <span>♥</span> CardioRisk AI
        </div>

        <nav>
          <a href="#home">Ana Sayfa</a>
          <a href="#about">Proje Hakkında</a>
          <a href="#features">Özellikler</a>
        </nav>

        <button className="nav-button">
          Projeyi Keşfet
        </button>
      </header>

      <main id="home" className="hero">
        <div className="hero-content">
          <span className="tag">
            YAPAY ZEKA DESTEKLİ VERİ ANALİZİ
          </span>

          <h1>
            Sağlık Verilerini
            <span> Akıllı Analizle </span>
            Keşfedin
          </h1>

          <p>
            CardioRisk AI, makine öğrenmesi algoritmaları
            kullanarak kardiyovasküler sağlık verilerini
            analiz eden eğitim amaçlı bir projedir.
          </p>

          <button className="primary-button">
            Analizi Keşfet →
          </button>
        </div>

        <div className="hero-card">
          <div className="heart-icon">♥</div>
          <h2>CardioRisk AI</h2>
          <p>Machine Learning Project</p>
          <div className="card-line"></div>
          <div className="stat">
            <span>ML Models</span>
            <strong>02</strong>
          </div>
          <div className="stat">
            <span>Dataset</span>
            <strong>4,240 Records</strong>
          </div>
          <div className="stat">
            <span>Classification</span>
            <strong>Binary</strong>
          </div>
        </div>
      </main>

      <section id="about" className="about">
        <h2>Proje Hakkında</h2>
        <p>
          Veri analizi ve makine öğrenmesi yöntemlerini
          bir araya getirerek sağlık verilerindeki
          örüntüleri incelemeyi amaçlıyoruz.
        </p>
      </section>
      <section id="features" className="features">
  <h2>Platform Özellikleri</h2>

  <div className="feature-container">
    <div className="feature-card">
      <h3>📊 Veri Analizi</h3>
      <p>Framingham veri setinin keşifsel analizi.</p>
    </div>

    <div className="feature-card">
      <h3>🧠 Makine Öğrenmesi</h3>
      <p>Logistic Regression ve Random Forest modelleri.</p>
    </div>

    <div className="feature-card">
      <h3>📈 Performans Analizi</h3>
      <p>Accuracy, Recall, F1-score ve ROC-AUC sonuçları.</p>
    </div>
  </div>
</section>
<Dashboard />
<ClassDistribution />
<ModelComparison />
<ConfusionMatrix />
<ModelNotes />
<PredictionForm />
    </div>
  );
}

export default App;
