import {useState} from "react";
import StatCard from "../components/StatCard";
import ChartCard from "../components/ChartCard";
import DeviceControl from "../components/DeviceControl";

export default function Dashboard(){
    const [temperature] = useState(25);
    const [humidity] = useState(60);
    const [soil] = useState(45);

    const sampleData = [20, 22, 24, 25, 23, 26, 28];

    return(
        <div className="p-6 space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard title="Temperature" value={temperature} unit="°C" />
                <StatCard title="Humidity" value={humidity} unit="%" />
                <StatCard  title="Soil Moisture" value={soil} unit="%" />

            </div>
            {/* Chart */}
            <ChartCard dataPoints={sampleData} />

            {/* Control */}
            <DeviceControl />
        </div>
    )
}