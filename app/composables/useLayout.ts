export const useLayout = () => {
  const isSidebarOpen = useState('isSidebarOpen', () => true)

  const toggleSidebar = () => {
    isSidebarOpen.value = !isSidebarOpen.value
  }

  return {
    isSidebarOpen,
    toggleSidebar
  }
}