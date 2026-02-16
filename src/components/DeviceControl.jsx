export default function DeviceControl(){
    return (
        <div className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="font-bold mb-4">Irrigation Control</h2>
            <div className="space-x-4">
                <button className="bg-green-500 text-white px-4 py-2 rounded">
                    ON
                </button>
                <button className="bg-green-500 text-white px-4 py-2 rounded">
                    OFF
                </button>
            </div>
        </div>
    )
}