
export default function Hero({ onRegister }) {
  return (
    <section className="bg-gradient-to-br from-indigo-50 to-gray-50 px-4 py-16 text-center md:py-24">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold text-gray-900 md:text-5xl">
          Registration Portal
        </h1>

        <p className="mt-4 text-base text-gray-600 md:text-lg">
          Register your business and explore all registered users in one place.
        </p>

        <button
          onClick={onRegister}
          className="mt-8 rounded-lg bg-indigo-600 px-8 py-3 text-lg font-semibold text-white shadow-md transition hover:bg-indigo-700"
        >
          Register Now
        </button>
      </div>
    </section>
  );
}
