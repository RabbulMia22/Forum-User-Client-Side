// Banner.jsx
import React from 'react';
import { FaSearch } from 'react-icons/fa';

const Banner = () => {
  return (
    <section className="bg-gradient-to-r from-primary to-secondary text-white py-20 container mx-auto rounded-2xl mt-2">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to ForumX</h1>
        <p className="text-lg md:text-xl mb-8">Search for topics using tags</p>

        {/* Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <input
            type="text"
            placeholder="Search by tag..."
            className="input input-bordered w-full max-w-md text-black"
            disabled
          />
          <button className="btn btn-accent" disabled>
            <FaSearch className="mr-2" /> Search
          </button>
        </div>
      </div>

      {/* Dummy Results */}
      <div className="mt-16 max-w-6xl mx-auto px-4">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Card 1 */}
          <div className="card bg-base-100 shadow-md">
            <div className="card-body">
              <h2 className="card-title">How to use React useEffect</h2>
              <p className="text-sm">Learn the basics of React's useEffect hook with practical examples...</p>
              <div className="mt-2">
                <span className="badge badge-primary">react</span>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="card bg-base-100 shadow-md">
            <div className="card-body">
              <h2 className="card-title">Understanding MongoDB Aggregation</h2>
              <p className="text-sm">Explore how MongoDB aggregation works and when to use it...</p>
              <div className="mt-2">
                <span className="badge badge-primary">mongodb</span>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="card bg-base-100 shadow-md">
            <div className="card-body">
              <h2 className="card-title">Tips for Writing Clean JavaScript</h2>
              <p className="text-sm">Write maintainable and readable JS with these best practices...</p>
              <div className="mt-2">
                <span className="badge badge-primary">javascript</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
