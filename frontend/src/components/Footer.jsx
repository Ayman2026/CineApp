import React from "react";

const Footer = () => (
  <footer className="bg-gray-900 text-gray-200 py-8 px-4">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:justify-between md:items-start gap-8">
      {/* About Section */}
      <div>
        <h2 className="font-semibold text-lg mb-1">CineApp</h2>
        <p className="text-gray-400 max-w-xs">
          Your personal hub to discover, save, and review movies. Made for film lovers by a film lover.
        </p>
      </div>
      {/* Made By Section */}
      <div className="flex flex-col items-center md:items-center">
        <span className="text-gray-400">
          Made with <span className="text-red-500">♥</span> by <span className="font-semibold text-blue-300">Ayman Hashmi</span>
        </span>
      </div>
      {/* Contact & Socials */}
      <div className="flex flex-col items-end">
        <div className="flex space-x-4 mb-2">
          <a href="https://github.com/ayman2026" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <svg className="w-6 h-6 text-gray-400 hover:text-blue-400 transition" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577v-2.234c-3.338.726-4.033-1.415-4.033-1.415-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.809 1.304 3.495.997.108-.775.418-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.932 0-1.31.467-2.381 1.236-3.221-.124-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.873.119 3.176.77.84 1.235 1.911 1.235 3.221 0 4.61-2.803 5.629-5.475 5.922.43.372.814 1.102.814 2.222v3.293c0 .322.218.694.825.576C20.565 21.796 24 17.297 24 12c0-6.63-5.37-12-12-12z"/>
            </svg>
          </a>
        </div>
        <div className="text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} CineApp. All rights reserved.
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
