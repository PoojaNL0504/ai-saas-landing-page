async function loadComponent(id, path) {
    const el = document.getElementById(id);
    if (!el) return;

    const res = await fetch(path);
    const html = await res.text();
    el.innerHTML = html;
}

async function loadAll() {
    await loadComponent("navbar-container", "components/navbar.html");
    await loadComponent("hero-container", "components/hero.html");
    await loadComponent("stats-container", "components/stats.html");
    await loadComponent("features-container", "components/features.html");
    await loadComponent("workflow-container", "components/how-it-works.html");
    await loadComponent("pricing-container", "components/pricing.html");
    await loadComponent("testimonials-container", "components/testimonials.html");
    await loadComponent("footer-container", "components/footer.html");
}

loadAll();