import { create } from 'zustand'

export const useUIStore = create((set) => ({
  // Navbar state
  mobileOpen:    false,
  scrolled:      false,
  activeSection: 'hero',

  // Actions
  toggleMobile:     () => set((s) => ({ mobileOpen: !s.mobileOpen })),
  closeMobile:      () => set({ mobileOpen: false }),
  setScrolled:      (v)  => set({ scrolled: v }),
  setActiveSection: (id) => set({ activeSection: id }),
}))
