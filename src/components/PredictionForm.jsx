
import { useState } from "react";

function PredictionForm() {
  // Formun başlangıç değerleri
  const initialValues = {
    age: "",
    male: "0",
    education: "2",
    currentSmoker: "0",
    cigsPerDay: "0",
    BPMeds: "0",
    prevalentStroke: "0",
    prevalentHyp: "0",
    diabetes: "0",
    totChol: "",
    sysBP: "",
    diaBP: "",
    BMI: "",
    heartRate: "",
    glucose: ""
  };

  // Form ve sonuç durumları
  const [formData, setFormData] = useState(initialValues);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Kullanıcı bir alanı değiştirdiğinde çalışır
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));
  };

  // Form gönderildiğinde API'ye istek gönderir
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setResult(null);

    // Boş alan kontrolü
    const emptyFields = Object.entries(formData).filter(
      ([, value]) => value === ""
    );

    if (emptyFields.length > 0) {
      setError("Lütfen tüm alanları doldurun.");
      return;
    }

    // Metin olarak tutulan değerleri sayıya dönüştür
    const numericData = {
      male: Number.parseInt(formData.male, 10),
      age: Number.parseInt(formData.age, 10),
      education: Number.parseInt(formData.education, 10),
      currentSmoker: Number.parseInt(formData.currentSmoker, 10),
      cigsPerDay: Number(formData.cigsPerDay),
      BPMeds: Number.parseInt(formData.BPMeds, 10),
      prevalentStroke: Number.parseInt(formData.prevalentStroke, 10),
      prevalentHyp: Number.parseInt(formData.prevalentHyp, 10),
      diabetes: Number.parseInt(formData.diabetes, 10),
      totChol: Number(formData.totChol),
      sysBP: Number(formData.sysBP),
      diaBP: Number(formData.diaBP),
      BMI: Number(formData.BMI),
      heartRate: Number(formData.heartRate),
      glucose: Number(formData.glucose)
    };

    // Sayısal değerlerin geçerli olup olmadığını kontrol et
    const invalidValues = Object.values(numericData).some(
      (value) => !Number.isFinite(value)
    );

    if (invalidValues) {
      setError("Lütfen tüm alanlara geçerli sayısal değerler girin.");
      return;
    }
    // Tansiyon değerlerinin tutarlılık kontrolü
if (numericData.sysBP <= numericData.diaBP) {
  setError("Sistolik kan basıncı, diyastolik kan basıncından büyük olmalıdır.");
  return;
}

// Sigara kullanımı kontrolü
if (
  numericData.currentSmoker === 0 &&
  numericData.cigsPerDay > 0
) {
  setError(
    "Mevcut sigara kullanımı Hayır seçildiğinde günlük sigara sayısı 0 olmalıdır."
  );
  return;
}

    try {
      setLoading(true);

      // FastAPI backend'ine istek gönder
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/predict`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(numericData)
        }
      );

      // API yanıtının JSON olup olmadığını kontrol et
const contentType = response.headers.get("content-type") || "";

if (!contentType.includes("application/json")) {
  throw new Error(
    `Sunucudan beklenmeyen yanıt alındı. HTTP ${response.status}`
  );
}

// API yanıtını JSON olarak oku
const responseData = await response.json();

      // API hata döndürdüyse
      if (!response.ok) {
        const errorMessage = Array.isArray(responseData.detail)
          ? responseData.detail.map((item) => item.msg).join(", ")
          : responseData.detail || "Tahmin sırasında bir hata oluştu.";

        throw new Error(errorMessage);
      }

      // Gelen tahmin sonuçlarını kaydet
      setResult(responseData);

      console.log("API tahmin sonuçları:", responseData);

    } catch (err) {
      console.error("API bağlantı hatası:", err);

      setError(
        err.message === "Failed to fetch"
          ? "API sunucusuna ulaşılamadı. FastAPI sunucusunun çalıştığını kontrol edin."
          : err.message
      );

    } finally {
      setLoading(false);
    }
  };

  // Formu temizle
  const handleReset = () => {
    setFormData({ ...initialValues });
    setResult(null);
    setError("");
  };

  // Modelin pozitif sınıf olasılığını yüzde olarak göster
  const formatProbability = (probability) => {
    return (probability * 100).toFixed(2) + "%";
  };

  // Tahmin edilen sınıfı açıkla
  const getPredictionLabel = (prediction) => {
    return prediction === 1
      ? "Sınıf 1: Takipte CHD olayı gözlenmiş"
      : "Sınıf 0: Takipte CHD olayı gözlenmemiş";
  };

  return (
    <section className="prediction-section" id="prediction">

      <div className="prediction-heading">
        <h2>Veri Giriş Formu</h2>
        <p>
          Analiz arayüzünü denemek için aşağıdaki alanları doldurun.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-grid">

          <div className="form-group">
            <label>Yaş</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              min="1"
              max="120"
              placeholder="Örn. 45"
              required
            />
          </div>

          <div className="form-group">
            <label>Cinsiyet</label>
            <select name="male" value={formData.male} onChange={handleChange}>
              <option value="0">Kadın</option>
              <option value="1">Erkek</option>
            </select>
          </div>

          <div className="form-group">
            <label>Eğitim Seviyesi</label>
            <select
              name="education"
              value={formData.education}
              onChange={handleChange}
            >
              <option value="1">Seviye 1</option>
              <option value="2">Seviye 2</option>
              <option value="3">Seviye 3</option>
              <option value="4">Seviye 4</option>
            </select>
          </div>

          <div className="form-group">
            <label>Mevcut Sigara Kullanımı</label>
            <select
              name="currentSmoker"
              value={formData.currentSmoker}
              onChange={handleChange}
            >
              <option value="0">Hayır</option>
              <option value="1">Evet</option>
            </select>
          </div>

          <div className="form-group">
            <label>Günlük Sigara Sayısı</label>
            <input
              type="number"
              name="cigsPerDay"
              value={formData.cigsPerDay}
              onChange={handleChange}
              min="0"
              placeholder="Örn. 10"
              required
            />
          </div>

          <div className="form-group">
            <label>Tansiyon İlacı Kullanımı</label>
            <select
              name="BPMeds"
              value={formData.BPMeds}
              onChange={handleChange}
            >
              <option value="0">Hayır</option>
              <option value="1">Evet</option>
            </select>
          </div>

          <div className="form-group">
            <label>İnme Geçmişi</label>
            <select
              name="prevalentStroke"
              value={formData.prevalentStroke}
              onChange={handleChange}
            >
              <option value="0">Hayır</option>
              <option value="1">Evet</option>
            </select>
          </div>

          <div className="form-group">
            <label>Hipertansiyon Geçmişi</label>
            <select
              name="prevalentHyp"
              value={formData.prevalentHyp}
              onChange={handleChange}
            >
              <option value="0">Hayır</option>
              <option value="1">Evet</option>
            </select>
          </div>

          <div className="form-group">
            <label>Diyabet</label>
            <select
              name="diabetes"
              value={formData.diabetes}
              onChange={handleChange}
            >
              <option value="0">Hayır</option>
              <option value="1">Evet</option>
            </select>
          </div>

          <div className="form-group">
            <label>Toplam Kolesterol</label>
            <input
              type="number"
              name="totChol"
              value={formData.totChol}
              onChange={handleChange}
              placeholder="Örn. 200"
              min="1"
              required
            />
          </div>

          <div className="form-group">
            <label>Sistolik Kan Basıncı</label>
            <input
              type="number"
              name="sysBP"
              value={formData.sysBP}
              onChange={handleChange}
              placeholder="Örn. 120"
              min="1"
              required
            />
          </div>

          <div className="form-group">
            <label>Diyastolik Kan Basıncı</label>
            <input
              type="number"
              name="diaBP"
              value={formData.diaBP}
              onChange={handleChange}
              placeholder="Örn. 80"
              min="1"
              required
            />
          </div>

          <div className="form-group">
            <label>Vücut Kitle İndeksi (BMI)</label>
            <input
              type="number"
              step="0.1"
              name="BMI"
              value={formData.BMI}
              onChange={handleChange}
              placeholder="Örn. 25"
              min="0.1"
              required
            />
          </div>

          <div className="form-group">
            <label>Kalp Atış Hızı</label>
            <input
              type="number"
              name="heartRate"
              value={formData.heartRate}
              onChange={handleChange}
              placeholder="Örn. 75"
              min="1"
              required
            />
          </div>

          <div className="form-group">
            <label>Glikoz</label>
            <input
              type="number"
              name="glucose"
              value={formData.glucose}
              onChange={handleChange}
              placeholder="Örn. 90"
              min="1"
              required
            />
          </div>

        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="submit-button"
            disabled={loading}
          >
            {loading ? "Tahmin Hesaplanıyor..." : "Verileri Gönder"}
          </button>

          <button
            type="button"
            className="reset-button"
            onClick={handleReset}
          >
            Formu Temizle
          </button>
        </div>
      </form>

      {/* Hata mesajı */}
      {error && (
        <p className="prediction-error" role="alert">
          {error}
        </p>
      )}

      {/* Tahmin sonuçları */}
      {result && (
        <div className="prediction-results" aria-live="polite">

          <h3>Model Tahmin Sonuçları</h3>

          <p className="results-description">
            Girilen veriler iki makine öğrenmesi modeli tarafından
            ayrı ayrı değerlendirildi.
          </p>

          <div className="result-grid">

            <div className="result-card">
              <h4>Logistic Regression</h4>

              <p className="result-label">
                Sınıf tahmini
              </p>

              <p className="result-prediction">
                {getPredictionLabel(
                  result.logistic_regression.prediction
                )}
              </p>

              <p className="result-label">
                Pozitif sınıf (TenYearCHD = 1) olasılık çıktısı
              </p>

              <p className="result-probability">
                {formatProbability(
                  result.logistic_regression.probability
                )}
              </p>
            </div>

            <div className="result-card">
              <h4>Random Forest</h4>

              <p className="result-label">
                Sınıf tahmini
              </p>

              <p className="result-prediction">
                {getPredictionLabel(
                  result.random_forest.prediction
                )}
              </p>

              <p className="result-label">
                Pozitif sınıf (TenYearCHD = 1) olasılık çıktısı
              </p>

              <p className="result-probability">
                {formatProbability(
                  result.random_forest.probability
                )}
              </p>
            </div>

          </div>

          <p className="results-disclaimer">
            {result.disclaimer}
            {" "}
            Olasılık değerleri model çıktılarıdır; klinik olarak
            doğrulanmış kişisel risk yüzdeleri değildir.
          </p>

        </div>
      )}

      <p className="form-disclaimer">
        Bu form eğitim ve arayüz gösterimi içindir. Klinik değerlendirme
        veya kişisel sağlık tahmini sağlamaz.
      </p>

    </section>
  );
}

export default PredictionForm;
