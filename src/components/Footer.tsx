import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="container mx-auto px-6 py-10">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <div>
            <h2 className="text-2xl font-bold mb-3">
              ShopNow
            </h2>

            <p className="text-gray-400">
              Your favorite online shopping destination.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-3">
              Quick Links
            </h3>

            <div className="flex flex-col gap-2 text-gray-400">
              <Link href="/">Home</Link>
              <Link href="/products">Products</Link>
              <Link href="/cart">Shopping Cart</Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-3">
              Contact Us
            </h3>

            <p className="text-gray-400">
              Email: support@shopnow.com
            </p>
          </div>

        </div>

        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
          © 2026 ShopNow. All rights reserved.
        </div>

      </div>
    </footer>
  );
}