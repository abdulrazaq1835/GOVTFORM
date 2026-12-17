export default function Footer() {
  return (
    <footer className="bg-gray-900 py-6 text-center text-sm text-gray-400">
      <div className="mx-auto max-w-6xl px-4">
        <p>© {new Date().getFullYear()} Registration Portal. All rights reserved.</p>
      </div>
    </footer>
  );
}