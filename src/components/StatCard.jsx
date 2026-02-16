export default function StatCard({ title, value, unit}) {
    return (
        <div className="bg-white shadow-md rounded-xl p-6 w-full">
            <h2 className="text-gray-500 text-sm">{title}</h2>
            <p className="text-2xl font-bold mt-2">
                {value} {unit}
            </p>
        </div>
    )
}