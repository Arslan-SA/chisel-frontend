import { Link } from "react-router-dom"
import { useAuth } from "./context/AuthContext"

export default function Navbar() {
  const { user, logout } = useAuth()

  return (
    <nav
      className="
        sticky top-0 z-50
        border-b border-border
        bg-panel/90
        backdrop-blur-md
      "
    >

      <div className="mx-auto flex h-[67px] max-w-full items-center justify-between px-8">
        <div className="flex items-center gap-4">
          <div>
            <Link to="/">
              <h1
                className="
                  font-display
                  text-3xl
                  font-bold
                  tracking-wide
                  text-ink
                "
              >
                CHISEL
              </h1>
            </Link>
          </div>
        </div>

        <div className="hidden items-center gap-12 md:flex">
          {[
            { label: "Projects", href: "/dashboard" },
            { label: "Blueprints", href: "/floorplan" },
            { label: "Workers", href: "#" },
            { label: "Issues", href: "#" },
          ].map((item) => (
            <Link
              key={item.label}
              to={item.href}
              className="
                relative
                font-body
                text-base
                text-faded
                transition-all
                duration-200
                hover:text-amber
              "
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber/20 font-bold text-amber">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="hidden text-sm font-medium text-ink md:block">{user.name}</span>
              </div>
              <button
                onClick={logout}
                className="
                  rounded-lg border border-border
                  px-4 py-1.5
                  font-body text-sm font-medium text-faded
                  transition-all duration-200
                  hover:bg-panel hover:text-ink
                "
              >
                Logout
              </button>
            </div>
          ) : (
            <Link to="/signin">
              <button
                className="
                  bg-amber
                  px-7 py-2
                  font-body
                  text-lg
                  font-semibold
                  text-paper
                  transition-all
                  duration-200
                  hover:bg-copper
                  hover:scale-105
                "
              >
                Get Started
              </button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
