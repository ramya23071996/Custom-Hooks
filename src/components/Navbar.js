import { Link } from "react-router-dom";
const navItems = [
  { name: "useCounter", path: "/counter" },
  { name: "useToggle", path: "/toggle" },
  { name: "useLocalStorage", path: "/localstorage" },
  { name: "useFetch", path: "/fetch" },
  { name: "useInput", path: "/input" },
  { name: "useDebounce", path: "/debounce" },
  { name: "usePrevious", path: "/previous" },
  { name: "useHover", path: "/hover" },
  { name: "useTitle", path: "/title" },
  { name: "useTimeout", path: "/timeout" },
  { name: "useClipboard", path: "/clipboard" },
  { name: "useMediaQuery", path: "/mediaquery" },
  { name: "useOnlineStatus", path: "/onlinestatus" },
  { name: "useGeolocation", path: "/geolocation" },
  { name: "useTheme", path: "/theme" },
];

export default function Navbar() {
  return (
    <nav>
      <ul>
        {navItems.map(item => (
          <li key={item.path}>
            <Link to={item.path}>{item.name}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
