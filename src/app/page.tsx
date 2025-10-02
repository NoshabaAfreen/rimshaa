export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100">
      <h1 className="text-4xl font-bold mb-6">Welcome to My Home Page</h1>
      <img
        src="/mypic.jpg"
        alt="My Picture"
        className="rounded-2xl shadow-lg w-80"
      />
    </main>
  );
}
