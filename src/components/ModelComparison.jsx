
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

const data = [
  {
    metric: "Accuracy",
    logistic: 0.671,
    randomForest: 0.697
  },
  {
    metric: "Recall",
    logistic: 0.605,
    randomForest: 0.519
  },
  {
    metric: "F1-score",
    logistic: 0.359,
    randomForest: 0.343
  },
  {
    metric: "ROC-AUC",
    logistic: 0.701,
    randomForest: 0.674
  }
];

function ModelComparison() {
  return (
    <div className="chart-card">
      <h3>Model Performans Karşılaştırması</h3>

      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="metric" />

          <YAxis domain={[0, 1]} />

          <Tooltip />

          <Legend />

          <Bar
            dataKey="logistic"
            name="Logistic Regression"
            fill="#287BC5"
          />

          <Bar
            dataKey="randomForest"
            name="Random Forest"
            fill="#E05265"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ModelComparison;
