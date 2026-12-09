
function Dashboard() {
  return (
    <section className="dashboard">
      <div className="dashboard-heading">
        <h2>CardioRisk AI Dashboard</h2>
        <p>Veri seti ve model performansına genel bakış</p>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <span>Toplam Gözlem</span>
          <h3>4.240</h3>
        </div>

        <div className="stat-card">
          <span>Özellik Sayısı</span>
          <h3>15</h3>
        </div>

        <div className="stat-card">
          <span>Sınıf 0</span>
          <h3>%84,81</h3>
        </div>

        <div className="stat-card">
          <span>Sınıf 1</span>
          <h3>%15,19</h3>
        </div>
      </div>

      <div className="model-results">
        <h3>Model Performans Karşılaştırması</h3>

        <table>
          <thead>
            <tr>
              <th>Metrik</th>
              <th>Logistic Regression</th>
              <th>Random Forest</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Accuracy</td>
              <td>%67,1</td>
              <td>%69,7</td>
            </tr>

            <tr>
              <td>Recall</td>
              <td>%60,5</td>
              <td>%51,9</td>
            </tr>

            <tr>
              <td>F1-score</td>
              <td>0,359</td>
              <td>0,343</td>
            </tr>

            <tr>
              <td>ROC-AUC</td>
              <td>0,701</td>
              <td>0,674</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default Dashboard;
