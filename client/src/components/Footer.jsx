import React from "react";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#1a1a1a] to-[#2a2a2a] text-white py-16 border-t border-[#8B0000]/20">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-3 mb-6">
            <span className="text-4xl">
                            <img style={{height:'60px', borderRadius:'50%'}} src="https://www.creativefabrica.com/wp-content/uploads/2022/04/17/Burger-Logo-Design-Graphics-29136403-2-580x387.jpg" alt="" />

            </span>
            <h2 className="text-2xl font-bold font-display text-white">BigBite</h2>
          </div>
          <p className="text-sm opacity-75 leading-relaxed font-medium">
            Fresh, delicious food delivered hot to your doorstep. Experience the best meals in town with BigBite.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-yellow-300 mb-5 flex items-center gap-2 text-lg">🍕 Food Categories</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <Link
                to="/products"
                className="hover:text-[#8B0000] transition-colors opacity-80 hover:opacity-100 font-medium"
              >
                Burgers
              </Link>
            </li>
            <li>
              <Link
                to="/products"
                className="hover:text-[#8B0000] transition-colors opacity-80 hover:opacity-100 font-medium"
              >
                Pizza
              </Link>
            </li>
            <li>
              <Link
                to="/products"
                className="hover:text-[#8B0000] transition-colors opacity-80 hover:opacity-100 font-medium"
              >
                Desserts
              </Link>
            </li>
          </ul>
        </div>

        {/* Support section */}
        <div>
          <h3 className="font-bold text-yellow-300 mb-5 flex items-center gap-2 text-lg">📞 Support</h3>
          <p className="text-sm opacity-75 leading-relaxed font-medium">
            Need help? Contact us for support and special requests.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-yellow-300 mb-5 flex items-center gap-2 text-lg">
            ✉️ Newsletter
          </h3>
          <p className="text-sm mb-4 opacity-75 font-medium">
            Get exclusive deals and new menu updates.
          </p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 bg-white/10 border-2 border-[#8B0000]/30 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#8B0000] text-white placeholder-white/40 font-medium transition-colors"
            />
            <button className="bg-gradient-to-r from-[#8B0000] to-[#A20000] text-white px-4 py-2.5 rounded-lg text-sm font-bold hover:shadow-lg hover:shadow-[#8B0000]/30 transition-all duration-300">
              Join
            </button>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-white/10 text-center text-xs opacity-60 font-medium">
        &copy; {new Date().getFullYear()} BigBite - Fresh Food Delivery. All rights reserved. 🚀
      </div>
    </footer>
  );
}
