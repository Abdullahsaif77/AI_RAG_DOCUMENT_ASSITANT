import {
  Menu,
  PanelRight,
  MoreHorizontal,
  FileText,
  ChevronRight,
} from "lucide-react";

import LogoutButton from "../../components/auth/LogoutButton"

interface AppHeaderProps {
  onMenuClick: () => void;
  onSourcesClick: () => void;
}

export default function AppHeader({
  onMenuClick,
  onSourcesClick,
}: AppHeaderProps) {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-[#e7e8e3] bg-white px-4 sm:px-6">

      <div className="flex min-w-0 items-center gap-3">

        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-[#626963] hover:bg-[#f7f7f4] lg:hidden"
          aria-label="Open navigation"
        >
          <Menu size={20} />
        </button>

        <div className="flex min-w-0 items-center gap-2">
          <FileText
            size={18}
            className="shrink-0 text-[#4169a8]"
          />

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-[#303632]">
              Research Paper.pdf
            </p>
            <p className="hidden text-[10px] text-[#929791] sm:block">
              PDF · 12 pages
            </p>
          </div>
        </div>

        <ChevronRight
          size={15}
          className="hidden text-[#b0b4ae] sm:block"
        />

        <span className="hidden text-xs text-[#777d79] md:block">
          New conversation
        </span>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">

        <div className="hidden items-center gap-1.5 rounded-full bg-[#edf5ef] px-2.5 py-1 sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-[#43866b]" />
          <span className="text-[10px] font-medium text-[#43866b]">
            Indexed
          </span>
        </div>

        <button
          onClick={onSourcesClick}
          className="rounded-lg p-2 text-[#626963] transition hover:bg-[#f7f7f4]"
          aria-label="Toggle sources panel"
        >
          <PanelRight size={18} />
        </button>

        <LogoutButton />

        <button
          className="rounded-lg p-2 text-[#626963] transition hover:bg-[#f7f7f4]"
          aria-label="More options"
        >
          <MoreHorizontal size={19} />
        </button>

      </div>
    </header>
  );
}