import {
    Chart as ChartJS,
    LineElement,
    CategoryScale,
    LinearScale,
    PointElement,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

export default function ChartCard({ dataPoints}) {
    const data = {
        labels:dataPoints.map((_, i) => i),
        datasets: [
            {
                label: "Temperature",
                data: dataPoints,
                borderColor: "green",
            },
        ],
    };
    return (
        <div className="bg-white shadow-md rounded-xl p-6">
            <Line data={data} />
        </div>
    )
}