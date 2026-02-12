export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-6 bg-white shadow-md">
      <h1 className="text-2xl font-bold text-blue-700 tracking-tight">
        IT<span className="text-slate-800">ResearchLab</span>
      </h1>
      <div className="space-x-6 text-slate-600 font-medium">
        <a href="#" className="hover:text-blue-600 transition">Home</a>
        <a href="#" className="hover:text-blue-600 transition">Research</a>
        <a href="#" className="hover:text-blue-600 transition">Publications</a>
        <a href="#" className="bg-blue-600 text-white px-4 py-2 rounded-lg">Contact</a>
      </div>
    </nav>
  );
}