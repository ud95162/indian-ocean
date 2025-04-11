'use client';

/**
 * Scroll to a specific section with smooth behavior
 * @param {string} id - The ID of the element to scroll to
 */
export const scrollToSection = (id) => {
  const element = document.getElementById(id);
  
  if (element) {
    // Get the header height to account for fixed header
    const header = document.querySelector('.site-header');
    const headerHeight = header ? header.offsetHeight : 0;
    
    // Calculate position with offset for header
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
    
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
};

/**
 * Create a function that handles both navigation and scroll
 * @param {string} id - The ID of the element to scroll to
 * @param {Function} router - Next.js router (optional for page changes)
 */
export const handleNavigation = (e, id) => {
  e.preventDefault();
  
  // If we're already on the home page, just scroll
  if (window.location.pathname === '/') {
    scrollToSection(id);
  } else {
    // Otherwise navigate to home page with the hash
    window.location.href = `/#${id}`;
  }
}; 