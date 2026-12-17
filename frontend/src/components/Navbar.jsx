
import { useState } from "react";
import ProfileModal from "./ProfileModal";

export default function Navbar({ onRegister, onChanged }) {
  const [open, setOpen] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const handleProfile = () => {
    setOpen(false);
    setShowProfile(true);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">

          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2 text-xl font-bold text-indigo-600"
          >
            <span>📋</span>
            <span>RegPortal</span>
          </a>

          {/* Desktop menu */}
          <nav className="hidden items-center gap-6 md:flex">
           

            <a
              href="#list"
              className="font-medium text-gray-700 hover:text-indigo-600"
            >
              All Registrations
            </a>

            <button
              onClick={handleProfile}
              className="font-medium text-gray-700 hover:text-indigo-600"
            >
              My Profile
            </button>

            <button
              onClick={onRegister}
              className="rounded-lg bg-indigo-600 px-5 py-2 font-semibold text-white transition hover:bg-indigo-700"
            >
              Register
            </button>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setOpen(!open)}
            className="rounded-md p-2 text-gray-700 hover:bg-gray-100 md:hidden"
            aria-label="Toggle menu"
          >
            {open ? (
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 6l12 12M6 18L18 6"
                />
              </svg>
            ) : (
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile dropdown */}
        {open && (
          <div className="border-t border-gray-200 bg-white px-4 py-3 md:hidden">
            <div className="flex flex-col gap-3">
              <a
                href="#"
                onClick={() => setOpen(false)}
                className="font-medium text-gray-700"
              >
                Home
              </a>

              <a
                href="#list"
                onClick={() => setOpen(false)}
                className="font-medium text-gray-700"
              >
                All Registrations
              </a>

              <button
                onClick={handleProfile}
                className="text-left font-medium text-gray-700"
              >
                My Profile
              </button>

              <button
                onClick={() => {
                  setOpen(false);
                  onRegister();
                }}
                className="rounded-lg bg-indigo-600 px-5 py-2 font-semibold text-white hover:bg-indigo-700"
              >
                Register
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Profile Modal */}
      {showProfile && (
        <ProfileModal
          onClose={() => setShowProfile(false)}
          onChanged={() => {
            setShowProfile(false);
            onChanged?.();
          }}
        />
      )}
    </>
  );
}
