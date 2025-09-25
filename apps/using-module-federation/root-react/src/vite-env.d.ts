/// <reference types="vite/client" />

declare module 'header/Header' {
  const Header: () => JSX.Element;

  export { Header };
  export default Header;
}

declare module 'footer/Footer' {
  const Footer: () => JSX.Element;

  export { Footer };
  export default Footer;
}
