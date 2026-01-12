const Header = () => {
  return (
    <div className="bg-black  p-4 sticky top-0 z-100 opacity-80">
      <div className="container mx-auto flex items-center ">
        <div className="flex flex-1 items-center">
          {" "}
          <a
            href="/"
            className="text-white text-3xl text-pretty font-medium p-4"
          >
            BATKEN
          </a>
        </div>
        <div className="flex gap-16">
          <ul className="flex space-x-4 text-white text-lg">
            <li>
              <a className="text-2xl font-bold" href="/about">
                О нас
              </a>
            </li>
            <li>
              <a className="text-2xl font-bold" href="/movies">
                Фильмы
              </a>
            </li>
          </ul>
        </div>
        <div>
          <button className="bg-white text-blue-500 px-4 py-2 rounded-md m-4">
            Войти
          </button>
        </div>
      </div>
    </div>
  );
};

export default Header;
