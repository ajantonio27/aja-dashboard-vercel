import { Bell, Search, Menu, Sun, Moon } from "lucide-react";

export default function Topbar({ title, onMenuClick, darkMode, setDarkMode }) {
  return (
    <header className="h-16 flex items-center justify-between px-6 border-b border-surface-border bg-surface/80 backdrop-blur-sm flex-shrink-0">
      {/* Left */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="p-2 rounded-lg text-zinc-500 hover:text-white hover:bg-white/5 transition-all duration-200 lg:hidden"
        >
          <Menu size={18} />
        </button>
        <div>
          <h1 className="text-base font-semibold text-white">{title}</h1>
          <p className="text-xs text-zinc-600">
            {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
          </p>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        {/* Search */}
        <div className="hidden md:flex items-center gap-2 bg-surface-card border border-surface-border rounded-xl px-3 py-2 w-52 group focus-within:border-accent/40 transition-all duration-200">
          <Search size={14} className="text-zinc-600 group-focus-within:text-accent transition-colors" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent text-sm text-white placeholder-zinc-600 outline-none w-full"
          />
          <kbd className="hidden lg:block text-zinc-700 text-xs font-mono bg-white/5 px-1.5 py-0.5 rounded">⌘K</kbd>
        </div>

        {/* Dark / Light toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2.5 rounded-xl text-zinc-500 hover:text-white hover:bg-white/5 transition-all duration-200"
          title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
        >
          {darkMode ? <Sun size={17} /> : <Moon size={17} />}
        </button>

        {/* Notifications */}
        <button className="relative p-2.5 rounded-xl text-zinc-500 hover:text-white hover:bg-white/5 transition-all duration-200">
          <Bell size={17} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-accent rounded-full" />
        </button>

        {/* Avatar */}
        <button className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center text-xs font-bold text-white ml-1 hover:ring-2 hover:ring-accent/50 transition-all duration-200">
          AJ
        </button>
      </div>
    </header>
  );
}