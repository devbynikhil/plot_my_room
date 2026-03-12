import { Box, Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import Button from "./ui/Button";
import { useOutletContext } from "react-router";

const Navbar = () => {
  const { isSignedIn, userName, signIn, signOut, theme, toggleTheme } =
    useOutletContext<AuthContext>();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: "#upload", label: "Upload" },
    { href: "#workflow", label: "Workflow" },
    { href: "#projects", label: "Projects" },
    { href: "#support", label: "Support" },
  ];

  const handleAuthClick = async () => {
    if (isSignedIn) {
      try {
        await signOut();
        setIsMenuOpen(false);
      } catch (e) {
        console.error(`Sign out failed: ${e}`);
      }

      return;
    }

    try {
      await signIn();
      setIsMenuOpen(false);
    } catch (e) {
      console.error(`Sign in failed: ${e}`);
    }
  };

  return (
    <header className="navbar">
      <nav className="inner">
        <div className="left">
          <div className="brand">
            <Box className="logo" />

            <span className="name">Plot My Room</span>
          </div>

          <ul className="links">
            {navLinks.map(({ href, label }) => (
              <a key={label} href={href}>
                {label}
              </a>
            ))}
          </ul>
        </div>

        <div className="actions">
          <Button
            onClick={toggleTheme}
            size="sm"
            variant="ghost"
            className="theme-toggle"
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            title={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
          >
            {theme === "light" ? <Moon size={14} /> : <Sun size={14} />}
            <span>{theme === "light" ? "Dark" : "Light"}</span>
          </Button>

          {isSignedIn ? (
            <>
              <span className="greeting">
                {userName ? `Hi, ${userName}` : "Signed in"}
              </span>

              <Button size="sm" onClick={handleAuthClick} className="btn">
                Log Out
              </Button>
            </>
          ) : (
            <>
              <Button onClick={handleAuthClick} size="sm" variant="ghost">
                Log In
              </Button>

              <a href="#upload" className="cta">
                Start Now
              </a>
            </>
          )}

          <Button
            type="button"
            size="sm"
            variant="ghost"
            className="menu-toggle"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </Button>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="mobile-menu">
          <div className="menu-panel">
            <div className="menu-links">
              {navLinks.map(({ href, label }) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {label}
                </a>
              ))}
            </div>

            <div className="menu-actions">
              <Button
                onClick={() => {
                  toggleTheme();
                  setIsMenuOpen(false);
                }}
                size="sm"
                variant="ghost"
                className="theme-toggle"
              >
                {theme === "light" ? <Moon size={14} /> : <Sun size={14} />}
                <span>{theme === "light" ? "Dark" : "Light"}</span>
              </Button>

              <Button onClick={handleAuthClick} size="sm" fullWidth>
                {isSignedIn ? "Log Out" : "Log In"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
