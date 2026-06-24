import React from 'react';
import { Search, Command, Music, Users, Calendar, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function CommandPalette() {
  const [isOpen, setIsOpen] = React.useState(false);

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsOpen((open) => !open);
      }
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-zinc-950/40 backdrop-blur-sm z-[100]"
          />
          <div className="fixed inset-0 z-[101] flex items-start justify-center pt-24 px-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              className="w-full max-w-xl bg-white rounded-2xl shadow-2xl border overflow-hidden pointer-events-auto"
            >
              <div className="flex items-center px-4 border-b">
                <Search className="h-4 w-4 text-muted-foreground" />
                <input
                  autoFocus
                  placeholder="Type a command or search..."
                  className="flex-1 h-12 px-3 text-sm outline-none bg-transparent"
                />
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded bg-muted/50 text-[10px] font-mono text-muted-foreground"
                >
                  ESC
                </button>
              </div>

              <div className="p-2 space-y-4">
                <div>
                  <h4 className="px-2 pb-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">sugerencias</h4>
                  <div className="space-y-1">
                    {[
                      { icon: Music, label: 'buscar canciones', shortcut: 'S' },
                      { icon: Users, label: 'ver equipo', shortcut: 'T' },
                      { icon: Calendar, label: 'calendario de eventos', shortcut: 'E' },
                    ].map((item, i) => (
                      <button key={i} className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-muted transition-colors group">
                        <div className="flex items-center gap-3">
                           <item.icon className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                           <span className="text-sm sentence-case">{item.label}</span>
                        </div>
                        <span className="text-[10px] font-mono text-muted-foreground border px-1.5 py-0.5 rounded bg-white">{item.shortcut}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-4 bg-muted/20 border-t flex items-center justify-between">
                <div className="flex items-center gap-4 text-[10px] text-muted-foreground font-medium uppercase tracking-tighter">
                   <div className="flex items-center gap-1"><span className="p-1 rounded bg-white border">↑↓</span> navegar</div>
                   <div className="flex items-center gap-1"><span className="p-1 rounded bg-white border">↵</span> seleccionar</div>
                </div>
                <div className="flex items-center gap-1 text-primary/40 font-bold italic tracking-tighter">
                   worship manager
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
