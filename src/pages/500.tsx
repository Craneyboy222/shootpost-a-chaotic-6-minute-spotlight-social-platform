import Link from 'next/link';

export default function Custom500() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold">500 - Server Error</h1>
      <Link href="/">
        <a className="mt-4 text-blue-500 hover:underline">Go back to home</a>
      </Link>
    </div>
  );
}
