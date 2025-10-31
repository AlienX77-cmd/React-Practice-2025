import { useState, useRef, useEffect } from "react";
import { FaBars, FaBell, FaSearch, FaUserCircle } from "react-icons/fa";

const Navbar = ({ sidebarToggle, setSidebarToggle }) => {
  const [toggle, setToggle] = useState(false);
  const menuRef = useRef(null);

  const items = ["Profile", "Settings", "Logout"];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setToggle(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="bg-gray-800 px-4 py-3 flex justify-between">
      <div className="flex items-center text-xl">
        <FaBars
          className="text-white me-4 cursor-pointer"
          onClick={() => setSidebarToggle(!sidebarToggle)}
        />
        <span className="text-white font-semibold">E-commerce</span>
      </div>
      <div className="flex items-center gap-x-5">
        <div className="relative md:w-65">
          <span className="relative md:absolute inset-y-0 left-0 flex items-center pl-2">
            <button className="p-1 focus:outline-none text-white md:text-black">
              <FaSearch />
            </button>
          </span>
          <input
            type="text"
            className="bg-white w-full px-4 py-1 pl-12 rounded shadow outline-none hidden md:block"
          />
        </div>

        <div className="text-white">
          <FaBell className="w-6 h-6" />
        </div>

        <div className="relative" ref={menuRef}>
          <button className="text-white" onClick={() => setToggle((s) => !s)}>
            <FaUserCircle className="w-6 h-6 mt-1" />
          </button>

          {toggle && (
            <div className="z-10 bg-white absolute rounded-lg shadow w-32 top-full -left-24 mt-1 p-2">
              <ul className="py-2 text-sm text-gray-950 list-none p-0 m-0">
                {items.map((item, index) => (
                  <li
                    key={index}
                    className="hover:bg-gray-200 rounded px-2 py-1 cursor-pointer"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
