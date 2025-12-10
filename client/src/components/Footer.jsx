import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-100 border-t border-gray-300 py-10 px-4 text-center text-sm text-gray-600">
      <div className="mb-4">
        <p>📱 Download our app on Play Store & App Store</p>
        <p>📧 contact@amberstudent.com | 📞 +91 8035735724</p>
      </div>
      <div className="flex justify-center gap-4 mb-4 flex-wrap text-blue-700 font-medium">
        <a href="/about" className="hover:underline">About</a>
        <a href="/careers" className="hover:underline">Careers</a>
        <a href="/blog" className="hover:underline">Blog</a>
        <a href="/support" className="hover:underline">Support</a>
        <a href="/privacy" className="hover:underline">Privacy Policy</a>
        <a href="/contact" className="hover:underline">Contact</a>
      </div>
      <p className="text-gray-500">© 2025 AmberStudent Clone. Built by Putta.</p>
    </footer>
  );
}

export default Footer;
