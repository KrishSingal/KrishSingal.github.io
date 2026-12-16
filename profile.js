// Profile pictures to alternate between, one per visit.
const PROFILE_PICS = ['Krish copy.jpg', 'white-sands.jpg'];

function pickProfilePic() {
  try {
    let idx = parseInt(sessionStorage.getItem('profilePicIdx'), 10);
    if (!Number.isInteger(idx)) {
      // New visit: advance from whatever was shown last time.
      const last = parseInt(localStorage.getItem('profilePicLast'), 10);
      idx = Number.isInteger(last) ? (last + 1) % PROFILE_PICS.length : 0;
      localStorage.setItem('profilePicLast', idx);
      sessionStorage.setItem('profilePicIdx', idx);
    }
    return PROFILE_PICS[idx] ?? PROFILE_PICS[0];
  } catch {
    return PROFILE_PICS[0];
  }
}

class SiteProfile extends HTMLElement {
  connectedCallback() {
    const activePage = this.getAttribute('active-page');
    const activeAttribute = (page) => activePage === page ? ' aria-current="page"' : '';

    this.innerHTML = `
      <aside class="site-profile">
        <img src="${pickProfilePic()}" alt="Krish Singal">
        <h2>Krish Singal</h2>
        <p class="profile-contact"> <span>ksingal@engineering.upenn.edu</span></p>
        <p class="profile-links">
          <a href="industry%20CV/Krish_Singal_CV.pdf" target="_blank" aria-label="CV" title="CV">
            <svg class="profile-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2-2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h8"/></svg><span>CV</span>
          </a>
          <a href="https://dblp.org/pid/327/9147.html" target="_blank" aria-label="DBLP" title="DBLP">
            <img class="profile-link-icon" src="https://cdn.simpleicons.org/dblp/000000" alt=""><span>DBLP</span>
          </a>
          <a href="https://scholar.google.com/citations?user=owzAoCoAAAAJ&hl=en" target="_blank" aria-label="Google Scholar" title="Google Scholar">
            <img class="profile-link-icon" src="https://cdn.simpleicons.org/googlescholar/000000" alt=""><span>Scholar</span>
          </a>
          <a href="https://github.com/KrishSingal" target="_blank" aria-label="GitHub" title="GitHub">
            <img class="profile-link-icon" src="https://cdn.simpleicons.org/github/000000" alt=""><span>Github</span>
          </a>
          <a href="https://x.com/thekrishsingal" target="_blank" aria-label="Twitter" title="Twitter">
            <img class="profile-link-icon" src="https://cdn.simpleicons.org/x/000000" alt=""><span>Twitter</span>
          </a>
          <a href="https://www.linkedin.com/in/krishsingal/" target="_blank" aria-label="LinkedIn" title="LinkedIn">
            <svg class="profile-link-icon" viewBox="0 0 24 24" fill="#000" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg><span>LinkedIn</span>
          </a>
        </p>
        <nav class="site-page-nav" aria-label="Main navigation">
          <a href="index.html"${activeAttribute('about')}>about</a>
          <a href="research.html"${activeAttribute('research')}>research</a>
          <a href="teaching.html"${activeAttribute('teaching')}>teaching</a>
          <a href="blog.html"${activeAttribute('blog')}>writing</a>
        </nav>
      </aside>
    `;
  }
}

customElements.define('site-profile', SiteProfile);