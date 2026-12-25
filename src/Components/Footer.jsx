
function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#202820] px-6 py-8 md:px-16">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-center md:flex-row">

        <p className="text-sm text-gray-300">
          © {year} NAJM — Formation web G1 & G2
        </p>

        <div className="flex gap-6 text-sm text-gray-300">
          <a href="#programme" className="hover:text-[#65A30D]">
            Programme
          </a>

          <a href="#projet" className="hover:text-[#65A30D]">
            Projet
          </a>

          <a href="#contact" className="hover:text-[#65A30D]">
            Contact
          </a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
