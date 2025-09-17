export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-8">
      <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-4 gap-8">
        {/* About */}
        <div>
          <h3 className="text-white font-bold text-lg mb-3">NoBroker-inspired</h3>
          <p className="text-gray-400 text-sm">
            Build an awesome rental product. Discover homes, apartments, and offices easily.
          </p>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-white font-bold text-lg mb-3">Company</h3>
          <ul className="space-y-1 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">About</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-white font-bold text-lg mb-3">Support</h3>
          <ul className="space-y-1 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-white font-bold text-lg mb-3">Newsletter</h3>
          <p className="text-gray-400 text-sm mb-3">
            Subscribe to get the latest updates on new properties and offers.
          </p>
          <div className="flex">
            <input
              type="email"
              placeholder="Your email"
              className="w-full px-3 py-2 rounded-l-md outline-none text-gray-900"
            />
            <button className="bg-blue-600 text-white px-4 py-2 rounded-r-md hover:bg-blue-700 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-800 mt-8 py-4 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} NoBroker-inspired. All rights reserved.
      </div>
    </footer>
  );
}
