function Header() {
  return (
    <div className="flex items-center w-full fixed top-0 gap-4 px-4 py-2 bg-gray-800 text-white z-10 shadow-md">
      <img
        src="/logo.png"
        alt="Logo"
        className="h-8 w-8 object-contain"
      />

      <div className="flex gap-4 text-sm font-medium">
        <div className="hover:bg-gray-700 px-2 py-1 rounded cursor-pointer transition-colors">
          File
        </div>
        <div className="hover:bg-gray-700 px-2 py-1 rounded cursor-pointer transition-colors">
          Edit
        </div>
      </div>
    </div>
  );
}

export default Header;
