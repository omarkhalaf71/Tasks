import React from 'react'
import { NavLink } from 'react-router-dom'

const NavBar = () => {
  return (
    <nav className="bg-gray-900 text-white shadow-lg">
      <ul className="flex justify-center space-x-8 py-4">
        {["task1", "task2", "task3", "task4", "task5"].map((task) => (
          <li key={task}>
            <NavLink
              to={`/${task}`}
              className={({ isActive }) =>
                `px-4 py-2 rounded-2xl transition-all duration-300 ${
                  isActive
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-gray-300 hover:bg-blue-500 hover:text-white"
                }`
              }
            >
              {task.toUpperCase()}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}


export default NavBar
