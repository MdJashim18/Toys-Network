import React from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import Bennar from "../Components/Bennar";
import LeftSide from "../Components/LeftSide";
import { Outlet } from "react-router";

const HomeLayouts = () => {
  return (
    <div className="w-11/12 mx-auto">
      <header>
        <Navbar />
        <Bennar />
      </header>

      <main className="w-11/12 mx-auto my-3 grid grid-cols-12 gap-5">
        <aside className="col-span-12 md:col-span-3">
          <LeftSide />
        </aside>

        <section className="col-span-12 md:col-span-9 sticky top-0 h-fit">
          <Outlet />
        </section>
      </main>

      <footer>
        <Footer />
      </footer>
    </div>
  );
};

export default HomeLayouts;
