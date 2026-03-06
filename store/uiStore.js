import { create } from 'zustand'

/**
 * Global UI store — manages nav state and active section.
 * Using Zustand keeps components clean: no prop-drilling,
 * no Context boilerplate.
 */
export const useUIStore = create((set) => ({
  // Navbar
  mobileOpen: false,
  scrolled:   false,
  toggleMobile: () => set((s) => ({ mobileOpen: !s.mobileOpen })),
  closeMobile:  () => set({ mobileOpen: false }),
  setScrolled:  (v) => set({ scrolled: v }),

  // Active nav link (highlighted while scrolling)
  activeSection: 'hero',
  setActiveSection: (id) => set({ activeSection: id }),
}))
