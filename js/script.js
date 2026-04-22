$(document).ready(function () {

  // Load all data via AJAX from profile.json
  $.getJSON("data/profile.json", function (data) {

    // ── Hero ──────────────────────────────────────────
    $("#hero-name").text(data.name);
    $("#hero-role").text(data.role);

    // ── About ─────────────────────────────────────────
    $("#about-text").text(data.about);

    // ── Education ─────────────────────────────────────
    let eduHTML = "";
    data.education.forEach(function (edu) {
      const minor = edu.minor
        ? `<small style="font-weight:400;color:#888"> | ${edu.minor}</small>`
        : "";
      eduHTML += `
        <div class="edu-card">
          <h5>${edu.degree}${minor}</h5>
          <p>${edu.institute} &nbsp;·&nbsp; ${edu.year}</p>
          <span class="badge-score">${edu.score}</span>
        </div>`;
    });
    $("#education-list").html(eduHTML);

    // ── Skill Tags ────────────────────────────────────
    let tagHTML = "";
    data.skillGroups.forEach(function (group) {
      tagHTML += `<p class="skill-group-label">${group.label}</p><div>`;
      group.skills.forEach(function (skill) {
        const cls = group.type === "highlight" ? "skill-tag highlight" : "skill-tag";
        tagHTML += `<span class="${cls}">${skill}</span>`;
      });
      tagHTML += `</div>`;
    });
    $("#skill-tags").html(tagHTML);

    // ── Skill Bars (animated) ─────────────────────────
    let barHTML = "";
    data.skillBars.forEach(function (s) {
      barHTML += `
        <div class="progress-label">
          <span>${s.name}</span><span>${s.level}%</span>
        </div>
        <div class="progress">
          <div class="progress-bar" data-w="${s.level}" style="width:0%"></div>
        </div>`;
    });
    $("#skill-bars").html(barHTML);

    // Animate bars after a short delay
    setTimeout(function () {
      $(".progress-bar").each(function () {
        const w = $(this).data("w");
        $(this).animate({ width: w + "%" }, 1200);
      });
    }, 400);

    // ── Projects ──────────────────────────────────────
    let projHTML = "";
    data.projects.forEach(function (p) {
      const points = p.points.map(pt => `<li>${pt}</li>`).join("");
      projHTML += `
        <div class="col-md-6">
          <div class="proj-card">
            <span class="sem-badge">${p.semester}</span>
            <h5>${p.title}</h5>
            <p>${p.desc}</p>
            <ul>${points}</ul>
          </div>
        </div>`;
    });
    $("#projects-list").html(projHTML);

    // ── Experience ────────────────────────────────────
    let expHTML = "";
    data.experience.forEach(function (e) {
      const points = e.points.map(pt => `<li>${pt}</li>`).join("");
      expHTML += `
        <div class="exp-card">
          <h5>${e.role}</h5>
          <div class="org">${e.org} &nbsp;·&nbsp; ${e.period}</div>
          <ul>${points}</ul>
        </div>`;
    });
    $("#experience-list").html(expHTML);

    // ── Achievements ──────────────────────────────────
    let achHTML = "";
    data.achievements.forEach(function (a) {
      achHTML += `
        <div class="achieve-card">
          <div class="trophy">${a.icon}</div>
          <h5>${a.title}</h5>
          <p>${a.desc}</p>
        </div>`;
    });
    $("#achievements-list").html(achHTML);

    // ── Contact ───────────────────────────────────────
    const c = data.contact;
    $("#contact-info").html(`
      <span class="contact-item">✉ <a href="mailto:${c.email}">${c.email}</a></span>
      <span class="contact-item">📞 ${c.phone}</span>
      <span class="contact-item"><a href="${c.linkedin}" target="_blank">${c.linkedin.replace("https://", "")}</a></span>
      <span class="contact-item"><a href="${c.github}" target="_blank">${c.github.replace("https://", "")}</a></span>
    `);

  }).fail(function () {
    console.error("Failed to load profile.json. Make sure you're running a local server.");
  });

  // ── Smooth scroll for nav links ───────────────────
  $(document).on("click", 'a[href^="#"]', function (e) {
    const target = $(this).attr("href");
    if ($(target).length) {
      e.preventDefault();
      $("html, body").animate({ scrollTop: $(target).offset().top - 70 }, 600);
    }
  });

});
