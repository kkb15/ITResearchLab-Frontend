import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Navbar />
      <Hero />
      <Features />
      <footer className="bg-slate-900 text-white py-6 text-center">
        <p>&copy; 2026 IT Research Lab - KITM. All rights reserved.</p>
      </footer>
    </div>
  );
}