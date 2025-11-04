import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

interface ChartDisplayProps {
  data: { name: string; calls: number }[];
}

export const ChartDisplay: React.FC<ChartDisplayProps> = ({ data }) => (
  <div className="w-full h-80 bg-white rounded-2xl shadow-md p-4">
    <h2 className="text-xl font-semibold mb-4 text-gray-800">
      Call Analytics Chart
    </h2>
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="calls" fill="#6366f1" radius={[5, 5, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  </div>
);
