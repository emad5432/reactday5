import React from 'react'

export default function Footer() {
return (
  <footer className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-950 text-white py-16 px-10">
    <div className="grid md:grid-cols-3 sm:grid-cols-1 gap-10 text-center">

      {/* Box 1 */}
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-cyan-400/30">
        <i className="fa-solid fa-box-open text-5xl text-cyan-400 mb-5 animate-bounce"></i>
        <h2 className="text-2xl font-bold mb-3 uppercase tracking-wide">Free Shipping</h2>
        <p className="text-gray-200 text-sm">
          Enjoy free and fast shipping on all orders.  
          Get your products delivered right to your door!
        </p>
      </div>

      {/* Box 2 */}
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-cyan-400/30">
        <i className="fa-solid fa-lock text-5xl text-cyan-400 mb-5 animate-pulse"></i>
        <h2 className="text-2xl font-bold mb-3 uppercase tracking-wide">Secure Payment</h2>
        <p className="text-gray-200 text-sm">
          Your transactions are 100% safe with advanced  
          encryption and trusted payment methods.
        </p>
      </div>

      {/* Box 3 */}
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-cyan-400/30">
        <i className="fa-solid fa-arrows-spin text-5xl text-cyan-400 mb-5 animate-spin-slow"></i>
        <h2 className="text-2xl font-bold mb-3 uppercase tracking-wide">Easy Returns</h2>
        <p className="text-gray-200 text-sm">
          Not satisfied? No problem!  
          Enjoy easy returns within 30 days.
        </p>
      </div>
    </div>
  </footer>
);

}
