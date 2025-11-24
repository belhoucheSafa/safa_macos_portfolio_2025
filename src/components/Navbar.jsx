import dayjs from "dayjs";
import { navLinks, navIcons } from "#constants";
const Navbar = () => {
  return (
    <nav>
      <div>
        <img src="/images/logo.svg" alt="logo" />
        <p className="font-bold">Safa's Portfolio</p>
        <ul>
          {navLinks.map(({ id, name }) => {
            return (
              <li key={id}>
                <p>{name}</p>
              </li>
            );
          })}
        </ul>
      </div>
      <div>
        <ul>
          {navIcons.map(({ id, img }) => {
            return (
              <li key={id}>
                <img src={img} alt={`icon-${id}`} className="icon-hover" />
              </li>
            );
          })}
        </ul>
        <time>{dayjs().format("ddd MMM D h:mm A")}</time>
      </div>
    </nav>
  );
};

export default Navbar;
