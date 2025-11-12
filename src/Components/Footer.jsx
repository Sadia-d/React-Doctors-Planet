import React from "react";
import { Link } from "react-router";

export default function FooterDoctorPlanet() {
  return (
    <footer className="bg-neutral text-neutral-content px-6 py-10">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Branding + short */}
        <div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-2xl font-bold">
              DP
            </div>
            <div>
              <h3 className="text-xl font-semibold">Doctor Planet</h3>
              <p className="text-sm opacity-80">Your health. Our mission.</p>
            </div>
          </div>

          <p className="mt-4 text-sm opacity-80">Providing trusted telemedicine &amp; local care since 1992. Book appointments, get prescriptions, and consult experienced doctors online.</p>

          <div className="mt-4">
            <h6 className="footer-title">Contact</h6>
            <p className="text-sm">Phone: <a href="tel:+880123456789" className="underline">+880 1234 56789</a></p>
            <p className="text-sm">Email: <a href="mailto:help@doctorplanet.com" className="underline">help@doctorplanet.com</a></p>
            <p className="text-sm">Address: 12 Health St, Dhaka, Bangladesh</p>
          </div>
        </div>

       
        <nav>
          <h6 className="footer-title">Services</h6>
          <ul className="space-y-2 mt-3 text-sm">
            <li><Link to="/appointments" className="hover:underline">Book Appointment</Link></li>
            <li><Link to="/doctors" className="hover:underline">Find a Doctor</Link></li>
            <li><Link to="/services" className="hover:underline">Services</Link></li>
            <li><Link to="/faq" className="hover:underline">FAQ</Link></li>
            <li><Link to="/contact" className="hover:underline">Contact Us</Link></li>
          </ul>

        </nav>

        {/* Newsletter + Social */}
        <div>
          <h6 className="footer-title">Subscribe</h6>
          <p className="text-sm mt-2">Get health tips, appointment reminders and special offers.</p>

          <form className="mt-4 flex max-w-md">
            <input
              type="email"
              placeholder="Your email"
              className="input input-bordered w-full mr-2"
              aria-label="email"
            />
            <button className="btn btn-primary">Subscribe</button>
          </form>

          <div className="mt-6">
            <h6 className="footer-title">Follow us</h6>
            <div className="flex gap-3 mt-3">
              {/* Replace href with real social links */}
              <a href="https://twitter.com" aria-label="Twitter" className="btn btn-ghost btn-circle">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" className="fill-current"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
              </a>

              <a href="https://youtube.com" aria-label="YouTube" className="btn btn-ghost btn-circle">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" className="fill-current"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
              </a>

              <a href="https://facebook.com" aria-label="Facebook" className="btn btn-ghost btn-circle">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" className="fill-current"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 mt-8 pt-6">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center text-sm">
          <p>© {new Date().getFullYear()} Doctor Planet — All rights reserved.</p>
          <div className="flex gap-4 mt-3 md:mt-0">
            <Link to="/terms" className="hover:underline">Terms</Link>
            <Link to="/privacy" className="hover:underline">Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
