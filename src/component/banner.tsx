export default function Navbar() {
  return (
    <header className="sticky top-0 z-9999 bg-black w-full">
      <div className="flex items-center justify-between px-6 py-3 w-full">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-md bg-gradient-to-br from-blue-600 to-indigo-500 flex items-center justify-center text-white font-bold">
            NB
          </div>
          <div className="font-semibold text-lg text-white">
            NoBroker<span className="text-gray-300">-inspired</span>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm text-white">
          <a className="hover:text-primary" href="#">Rent</a>
          <a className="hover:text-primary" href="#">Buy</a>
          <a className="hover:text-primary" href="#">Sell</a>
          <a className="hover:text-primary" href="#">Post Property</a>
        </nav>

        <div className="flex items-center gap-3">
          <button className="hidden md:inline-block px-4 py-2 rounded-md border border-white text-white">
            Login
          </button>
          <button className="px-4 py-2 rounded-md bg-primary text-white">
            Sign up
          </button>
        </div>
      </div>
    </header>
  );
}
