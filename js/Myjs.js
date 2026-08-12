/* =========================================================
   Raghad Agbaria — Portfolio interactions (Vanilla JS, ES6+)
   ========================================================= */

;(() => {
  "use strict"

  const $ = (selector, scope = document) => scope.querySelector(selector)
  const $$ = (selector, scope = document) => [
    ...scope.querySelectorAll(selector),
  ]

  /* ---------- Navbar scroll state ---------- */
  const nav = $("#nav")
  const toTop = $("#toTop")

  const onScroll = () => {
    const y = window.scrollY
    nav?.classList.toggle("is-scrolled", y > 24)
    toTop?.classList.toggle("is-visible", y > 600)
  }

  window.addEventListener("scroll", onScroll, { passive: true })
  onScroll()

  /* ---------- Mobile navigation ---------- */
  const toggle = $("#navToggle")
  const links = $("#navLinks")

  const setMenu = (open) => {
    toggle?.classList.toggle("is-open", open)
    links?.classList.toggle("is-open", open)
    toggle?.setAttribute("aria-expanded", String(open))
    toggle?.setAttribute("aria-label", open ? "Close menu" : "Open menu")
  }

  toggle?.addEventListener("click", () => {
    setMenu(!links?.classList.contains("is-open"))
  })

  $$(".nav__links a").forEach((link) =>
    link.addEventListener("click", () => setMenu(false)),
  )

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false)
  })

  window.addEventListener("resize", () => {
    if (window.innerWidth > 860) setMenu(false)
  })

  /* ---------- Scroll reveal ---------- */
  const revealItems = $$(".reveal")

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (!entry.isIntersecting) return
          const delay = Math.min(index * 70, 280)
          setTimeout(() => entry.target.classList.add("is-visible"), delay)
          revealObserver.unobserve(entry.target)
        })
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    )

    revealItems.forEach((item) => revealObserver.observe(item))
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"))
  }

  /* ---------- Active navigation item ---------- */

  const sections = $$("section[id]")
  const navLinks = $$(".nav__link")

  const setActive = (id) => {
    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${id}`
      link.classList.toggle("is-active", isActive)
    })
  }

  const updateActiveSection = () => {
    const scrollPosition = window.scrollY + 150

    let currentSection = sections[0]?.id

    sections.forEach((section) => {
      if (scrollPosition >= section.offsetTop) {
        currentSection = section.id
      }
    })

    if (currentSection) {
      setActive(currentSection)
    }
  }

  window.addEventListener("scroll", updateActiveSection, {
    passive: true,
  })

  window.addEventListener("load", updateActiveSection)

  updateActiveSection()
  /* ---------- Smooth scrolling (fallback for older browsers) ---------- */
  const supportsSmooth = "scrollBehavior" in document.documentElement.style

  if (!supportsSmooth) {
    $$('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", (event) => {
        const target = document.getElementById(
          link.getAttribute("href").slice(1),
        )
        if (!target) return
        event.preventDefault()
        window.scrollTo(0, target.offsetTop - 88)
      })
    })
  }

  /* ---------- Back to top ---------- */
  toTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: supportsSmooth ? "smooth" : "auto" })
  })

  /* ---------- Toast helper ---------- */
  const toast = $("#toast")
  let toastTimer

  const showToast = (message) => {
    if (!toast) return
    toast.textContent = message
    toast.classList.add("is-visible")
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2400)
  }

  /* ---------- Copy email ---------- */
  const copyBtn = $("#copyEmail")

  copyBtn?.addEventListener("click", async () => {
    const email = copyBtn.dataset.email ?? ""
    try {
      await navigator.clipboard.writeText(email)
      showToast("Email copied to clipboard")
    } catch {
      showToast(email)
    }
  })
})()
