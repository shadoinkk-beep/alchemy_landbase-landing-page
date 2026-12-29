import Contact from "@/components/common/Contact";
import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <section className="container_section">
        <div className="container_content flex flex-col items-center justify-center text-center">
          <h1 className="text-7xl font-bold text-black mb-4">404</h1>
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">
            Oops! Property not found
          </h2>
          <p className="text-gray-600 max-w-md mb-8">
            The page you’re looking for might have been removed, is under
            construction, or simply doesn’t exist.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link href="/" className="button_black_bg">Back to Home</Link>
            <Link href="/about" className="button_white_bg">About Us</Link>
          </div>
        </div>
      </section>
      <Contact />
    </>
  );
}
