
const matrices = [
  {
    name: "Logistic Regression",
    values: [
      [491, 228],
      [51, 78]
    ]
  },
  {
    name: "Random Forest",
    values: [
      [524, 195],
      [62, 67]
    ]
  }
];

function ConfusionMatrix() {
  return (
    <div className="chart-card">
      <h3>Confusion Matrix Karşılaştırması</h3>

      <div className="matrix-container">
        {matrices.map((model) => (
          <div className="matrix-card" key={model.name}>
            <h4>{model.name}</h4>

            <p>Gerçek değer / Tahmin edilen değer</p>

            <table>
              <thead>
                <tr>
                  <th></th>
                  <th>Tahmin 0</th>
                  <th>Tahmin 1</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <th>Gerçek 0</th>
                  <td className="correct">
                    {model.values[0][0]}
                  </td>
                  <td className="incorrect">
                    {model.values[0][1]}
                  </td>
                </tr>

                <tr>
                  <th>Gerçek 1</th>
                  <td className="incorrect">
                    {model.values[1][0]}
                  </td>
                  <td className="correct">
                    {model.values[1][1]}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ConfusionMatrix;
