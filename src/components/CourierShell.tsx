import type { ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Bike, ClipboardCheck, FileText, History, User, ShoppingBag, Shield } from "lucide-react";
import { useUser } from "@/lib/use-user";

interface Props {
  children: ReactNode;
  hideNav?: boolean;
}

export function CourierShell({ children, hideNav }: Props) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const { canOrder, isAdmin } = useUser();

  const navItems = [
    { to: "/entregador", label: "Grupos", icon: Bike, exact: true },
    { to: "/entregador/propostas", label: "Propostas", icon: FileText, exact: false },
    { to: "/entregador/aceitos", label: "Serviços", icon: ClipboardCheck, exact: false },
    { to: "/entregador/historico", label: "Histórico", icon: History, exact: false },
    ...(canOrder ? [{ to: "/home", label: "Pedir", icon: ShoppingBag, exact: false }] : []),
    ...(isAdmin ? [{ to: "/admin", label: "Admin", icon: Shield, exact: false }] : []),
    { to: "/perfil", label: "Perfil", icon: User, exact: false },
  ] as const;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="pb-28 max-w-screen-sm mx-auto motion-fade-in">{children}</div>
      {!hideNav && (
        <nav className="fixed bottom-0 left-0 right-0 z-40 bg-card/90 backdrop-blur-xl border-t border-border/70 shadow-nav px-2 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] flex justify-between items-center max-w-screen-sm mx-auto">
          {navItems.map(({ to, label, icon: Icon, exact }) => {
            const active = exact ? path === to : path.startsWith(to);
            return (
              <Link
                key={to}
                to={to}
                aria-current={active ? "page" : undefined}
                className={`motion-interactive relative flex flex-col items-center gap-1 py-1.5 px-2 min-w-[54px] min-h-11 rounded-xl ${
                  active ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <span
                  aria-hidden
                  className={`absolute -top-2 left-1/2 h-0.5 w-6 -translate-x-1/2 rounded-full bg-primary transition-all duration-300 ${active ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"}`}
                />
                <Icon size={20} strokeWidth={active ? 2.2 : 1.7} />
                <span className="text-[10px] font-semibold tracking-tight whitespace-nowrap">{label}</span>
              </Link>
            );
          })}
        </nav>
      )}
    </div>
  );
}