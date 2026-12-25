function Header() {
  return (
    <header className="w-full bg-[#F7F8F5] px-6 py-5 md:px-16">
      <nav className="flex items-center justify-between">

        <a href="#" className="text-2xl font-bold text-[#233D2D]">
          NAJM<span className="text-[#65A30D]">.</span>
          <span className="ml-2 text-sm font-normal">Sprint Hub</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <a href="#programme" className="text-[#5D695F] hover:text-[#65A30D]">
            Programme
          </a>

          <a href="#projet" className="text-[#5D695F] hover:text-[#65A30D]">
            Projet
          </a>

          <a href="#contact" className="text-[#5D695F] hover:text-[#65A30D]">
            Contact
          </a>
        </div>

        <a
          href="#contact"
          className="rounded-full bg-[#233D2D] px-5 py-3 text-sm font-semibold text-white hover:bg-[#65A30D]"
        >
          Rejoindre
        </a>

      </nav>
    </header>
  );
}

export default Header;
