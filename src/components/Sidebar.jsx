export default function Sidebar() {
    return (
        <div className="bg-slate-800 text-white w-60 min-h-screen p-4 ">
            <ul className="space-y-4">
                <li className="hover:text-green-400 cursor-pointer">Dashboard</li>
                <li className="hover:text-green-400 cursor-pointer">Device </li>
                <li className="hover:text-green-400 cursor-pointer">Alerts</li>
                <li className="hover:text-green-400 cursor-pointer">Setting</li>
            </ul>
        </div>
    );
}