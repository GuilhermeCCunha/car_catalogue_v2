import { Controller } from "@hotwired/stimulus"

const THEME_ICONS = {
  light: "bi-sun-fill",
  dark: "bi-moon-stars-fill",
  auto: "bi-circle-half"
}

export default class extends Controller {
  static targets = ["button", "activeIcon"]

  connect() {
    this.mediaQuery = window.matchMedia("(prefers-color-scheme: dark)")
    this.handleSystemChange = () => this.currentTheme === "auto" && this.applyTheme("auto")
    this.mediaQuery.addEventListener("change", this.handleSystemChange)

    this.applyTheme(this.currentTheme)
  }

  activeIconTargetConnected(icon) {
    this.updateIcon(this.currentTheme, icon)
  }

  buttonTargetConnected(button) {
    const theme = button.dataset.themeValue
    const icon = button.querySelector("i")
    if (icon && THEME_ICONS[theme]) {
      icon.classList.add(THEME_ICONS[theme])
    }
  }

  disconnect() {
    this.mediaQuery?.removeEventListener("change", this.handleSystemChange)
  }

  setTheme(event) {
    const newTheme = event.currentTarget.dataset.themeValue
    localStorage.setItem("theme", newTheme)
    this.applyTheme(newTheme)
  }

  applyTheme(theme) {
    const effectiveTheme = theme === "auto" ? this.systemTheme : theme

    document.documentElement.setAttribute("data-bs-theme", effectiveTheme)
    this.updateIcon(theme)
    this.updateButton(theme)
  }

  updateButton(theme) {
    this.buttonTargets.forEach((button) => {
      const isSelected = button.dataset.themeValue === theme
      button.classList.toggle("active", isSelected)
      button.setAttribute("aria-pressed", isSelected.toString())
    })
  }

  updateIcon(theme, target = this.hasActiveIconTarget ? this.activeIconTarget : null) {
    if (!target) return

    const iconClass = THEME_ICONS[theme]
    target.classList.remove(...Object.values(THEME_ICONS))
    target.classList.add(iconClass)
  }

  get systemTheme() {
    return this.mediaQuery.matches ? "dark" : "light"
  }

  get currentTheme() {
    const savedTheme = localStorage.getItem("theme")
    return THEME_ICONS[savedTheme] ? savedTheme : "light"
  }
}
