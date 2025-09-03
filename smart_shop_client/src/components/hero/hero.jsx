import React from "react";

function Hero() {
  return (
    <div>
      <section className="bg-white text-gray-800">
        <div className="container flex flex-col justify-center p-6 mx-auto sm:py-12 lg:py-24 lg:flex-row lg:justify-between">
          <div className="flex flex-col mx-auto justify-center p-6 text-center rounded-sm lg:max-w-md xl:max-w-lg ">
            <div>
              <h1 className="text-5xl font-semibold ">
                Welcome to Our
                <span className="text-violet-500 font-bold "> smart shop </span>
              </h1>
              <p className="mt-6 mb-8 text-lg sm:mb-12">
                Dictum aliquam porta in condimentum ac integer
                <br className="hidden md:inline lg:hidden" />
                turpis pulvinar, est scelerisque ligula sem
              </p>
            </div>
            <div className="flex flex-col space-y-4 sm:items-center sm:justify-center sm:flex-row sm:space-y-0 sm:space-x-4 lg:justify-start">
              <a
                rel="noopener noreferrer"
                href="#"
                className="px-8 py-3 text-lg font-semibold rounded dark:bg-violet-600 dark:text-gray-50"
              >
                Suspendisse
              </a>
              <a
                rel="noopener noreferrer"
                href="#"
                className="px-8 py-3 text-lg font-semibold border rounded dark:border-gray-800"
              >
                Malesuada
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Hero;
