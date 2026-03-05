import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRegistration } from "@/contexts/RegistrationContext";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/competitions", label: "Competitions" },
  { to: "/workshops", label: "Workshops" },
  { to: "/calendar", label: "Events" },
  { to: "/dashboard", label: "My Dashboard" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, handleLogout } = useRegistration();

  const handleLogoutClick = () => {
    handleLogout();
    navigate("/auth");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 shadow-sm">
      <div className="container flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[hsl(var(--primary))] to-[hsl(var(--secondary))] shadow-md">
            <span className="text-lg font-bold text-primary-foreground font-display">S</span>
          </div>
          <span className="text-2xl font-bold font-display text-foreground">
            Skill<span className="text-accent">Arena</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-3 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`rounded-full px-4 py-2 text-base font-medium transition-colors hover:bg-[hsl(var(--accent))/0.08] hover:scale-105 ${
                location.pathname === link.to
                  ? "text-primary font-semibold"
                  : "text-muted-foreground"
              }`}
            >
              <span className="inline-block mr-2">⭐</span>
              {link.label}
            </Link>
          ))}
        </nav>

        {/* User section and logout */}
        <div className="hidden md:flex items-center gap-4">
          {user && (
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-semibold text-foreground">{user.name}</p>
                <p className="text-xs text-muted-foreground">Grade {user.grade}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center text-white font-bold">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogoutClick}
                className="ml-2"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          )}
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-border bg-background p-4 md:hidden">
          {/* User info on mobile */}
          {user && (
            <div className="mb-4 pb-4 border-b border-border">
              <p className="text-sm font-semibold">{user.name}</p>
              <p className="text-xs text-muted-foreground">Grade {user.grade}</p>
            </div>
          )}

          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={`rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-muted ${
                  location.pathname === link.to
                    ? "text-primary font-semibold"
                    : "text-muted-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
            {user && (
              <Button
                variant="outline"
                className="mt-4 w-full justify-start"
                onClick={() => {
                  handleLogoutClick();
                  setOpen(false);
                }}
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
