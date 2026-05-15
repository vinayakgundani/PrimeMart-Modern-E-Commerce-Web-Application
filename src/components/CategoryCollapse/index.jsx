import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { CiSquarePlus, CiSquareMinus } from "react-icons/ci";

function CategoryCollapse() {
  const [openIndex, setOpenIndex] = useState(null);
  const [innerOpen, setInnerOpen] = useState(null);
  const location = useLocation();

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
    setInnerOpen(null);
  };

  const toggleInner = (index) => {
    setInnerOpen(innerOpen === index ? null : index);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <aside className="w-[280px] bg-white border-r h-screen overflow-y-auto">
      <ul>

        {/* ================= MEN ================= */}
        <li className="relative border-b">
          <Link to="/men" className="block px-4 py-3 bg-[#f6f9fc]">
            Men
          </Link>

          {openIndex === 0 ? (
            <CiSquareMinus
              size={16}
              className="absolute right-4 top-4 cursor-pointer"
              onClick={() => toggle(0)}
            />
          ) : (
            <CiSquarePlus
              size={16}
              className="absolute right-4 top-4 cursor-pointer"
              onClick={() => toggle(0)}
            />
          )}

          {openIndex === 0 && (
            <ul className="border-t">

              {/* Men Clothing */}
              <li className="relative">
                <Link to="/men/clothing" className="block px-8 py-2 font-medium">
                  Clothing
                </Link>

                {innerOpen === 0 ? (
                  <CiSquareMinus
                    size={14}
                    className="absolute right-4 top-3 cursor-pointer"
                    onClick={() => toggleInner(0)}
                  />
                ) : (
                  <CiSquarePlus
                    size={14}
                    className="absolute right-4 top-3 cursor-pointer"
                    onClick={() => toggleInner(0)}
                  />
                )}

                {innerOpen === 0 && (
                  <ul className="border-t">
                    {[
                      { name: "T-Shirts", path: "/men/tshirts" },
                      { name: "Shirts", path: "/men/shirts" },
                      { name: "Jeans", path: "/men/jeans" },
                      { name: "Jackets", path: "/men/jackets" },
                    ].map((item, i) => (
                      <li key={i} className="border-b">
                        <Link
                          to={item.path}
                          className={`block px-12 py-2 text-[14px]
                            ${isActive(item.path)
                              ? "text-red-500 font-medium"
                              : "hover:text-red-500"
                            }`}
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>

              {/* Men Accessories */}
              <li className="border-t">
                <Link
                  to="/men/accessories"
                  className="block px-8 py-2 hover:text-red-500"
                >
                  Accessories
                </Link>
              </li>
            </ul>
          )}
        </li>

        {/* ================= WOMEN ================= */}
        <li className="relative border-b">
          <Link to="/women" className="block px-4 py-3">
            Women
          </Link>

          {openIndex === 1 ? (
            <CiSquareMinus
              size={16}
              className="absolute right-4 top-4 cursor-pointer"
              onClick={() => toggle(1)}
            />
          ) : (
            <CiSquarePlus
              size={16}
              className="absolute right-4 top-4 cursor-pointer"
              onClick={() => toggle(1)}
            />
          )}

          {openIndex === 1 && (
            <ul className="border-t">

              {/* Women Clothing */}
              <li className="relative">
                <Link to="/women/clothing" className="block px-8 py-2 font-medium">
                  Clothing
                </Link>

                {innerOpen === 1 ? (
                  <CiSquareMinus
                    size={14}
                    className="absolute right-4 top-3 cursor-pointer"
                    onClick={() => toggleInner(1)}
                  />
                ) : (
                  <CiSquarePlus
                    size={14}
                    className="absolute right-4 top-3 cursor-pointer"
                    onClick={() => toggleInner(1)}
                  />
                )}

                {innerOpen === 1 && (
                  <ul className="border-t">
                    {[
                      { name: "Tops", path: "/women/tops" },
                      { name: "Dresses", path: "/women/dresses" },
                      { name: "Ethnic Wear", path: "/women/ethnic" },
                      { name: "Handbags", path: "/women/handbags" },
                    ].map((item, i) => (
                      <li key={i} className="border-b">
                        <Link
                          to={item.path}
                          className={`block px-12 py-2 text-[14px]
                            ${isActive(item.path)
                              ? "text-red-500 font-medium"
                              : "hover:text-red-500"
                            }`}
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>

              {/* Women Beauty */}
              <li className="border-t">
                <Link
                  to="/women/beauty"
                  className="block px-8 py-2 hover:text-red-500"
                >
                  Beauty & Care
                </Link>
              </li>
            </ul>
          )}
        </li>

      </ul>
    </aside>
  );
}

export default CategoryCollapse;
