"use client";
import Link from "next/link";
import React from "react";

function Header() {
  return (
    <div>
      <header className="p-2 bg-gray-100 text-gray-800 border-b border-gray-400">
        <div className="container flex justify-between h-16 mx-auto">
          <Link
            rel="noopener noreferrer"
            href="/"
            aria-label="Back to homepage"
            className="flex items-center p-2"
          >
            <h1 className="text-xl font-serif font-semibold text-violet-500">
              SMART SHOP
            </h1>
          </Link>
          <ul className="items-stretch hidden space-x-3 lg:flex">
            <li className="flex">
              <Link
                rel="noopener noreferrer"
                href="/"
                className="flex items-center px-4 -mb-1 border-b-2 dark:text-violet-600 dark:border-violet-600"
              >
                Home
              </Link>
            </li>
            <li className="flex">
              <Link
                rel="noopener noreferrer"
                href="/all-products"
                className="flex items-center px-4 -mb-1 border-b-2 dark:border-"
              >
                Product
              </Link>
            </li>
            <li className="flex">
              <Link
                rel="noopener noreferrer"
                href="/create_product"
                className="flex items-center px-4 -mb-1 border-b-2 dark:border-"
              >
                Create Product
              </Link>
            </li>
          </ul>
          <div className="items-center flex-shrink-0 hidden lg:flex gap-2">
            <Link href={"/signin"}>
              <button className="self-center px-6 py-2 font-semibold rounded bg-violet-500 text-white hover:text-gray-300 hover:bg-violet-600 transition-all delay-100">
                Sign in
              </button>
            </Link>
            <Link href={"/signup"}>
              <button className="self-center px-6 py-2 font-semibold rounded bg-violet-500 text-white hover:text-gray-300 hover:bg-violet-600 transition-all delay-100">
                Sign up
              </button>
            </Link>
          </div>
        </div>
      </header>
    </div>
  );
}

export default Header;
