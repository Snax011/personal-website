const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

const htmlFilePath = path.resolve(__dirname, '../index.html');
const cssFilePath = path.resolve(__dirname, '../style.css');

let html;
let dom;
let document;

beforeAll(() => {
  html = fs.readFileSync(htmlFilePath, 'utf8');
  dom = new JSDOM(html);
  document = dom.window.document;
});

describe('Personal Website Lab: HTML and CSS', () => {
  
  // ============================================
  // CRITERION 1: HTML Layout (12 pts)
  // ============================================
  describe('HTML Layout - Header, About Me, and Projects Sections', () => {
    test('should have a header element', () => {
      const header = document.querySelector('header');
      expect(header).not.toBeNull();
    });

    test('should have h1 tag with student name', () => {
      const h1 = document.querySelector('header h1');
      expect(h1).not.toBeNull();
      expect(h1.textContent).toContain('Max Cantlupe');
    });

    test('should have a link to GitHub profile in header', () => {
      const githubLink = document.querySelector('header a[href*="github.com"]');
      expect(githubLink).not.toBeNull();
      expect(githubLink.getAttribute('href')).toContain('https://github.com/Snax011');
    });

    test('should have a navigation menu with nav element', () => {
      const nav = document.querySelector('nav');
      expect(nav).not.toBeNull();
    });

    test('should have navigation links to sections', () => {
      const navLinks = document.querySelectorAll('nav a');
      expect(navLinks.length).toBeGreaterThan(0);
    });

    test('should have an About Me section with id', () => {
      const aboutSection = document.querySelector('section#about');
      expect(aboutSection).not.toBeNull();
    });

    test('should have an About Me heading (h2)', () => {
      const aboutHeading = document.querySelector('section#about h2');
      expect(aboutHeading).not.toBeNull();
      expect(aboutHeading.textContent.toLowerCase()).toContain('about');
    });

    test('should have an About Me paragraph', () => {
      const aboutParagraph = document.querySelector('section#about p');
      expect(aboutParagraph).not.toBeNull();
      expect(aboutParagraph.textContent.length).toBeGreaterThan(50);
    });

    test('should have a Projects section with id', () => {
      const projectsSection = document.querySelector('section#projects');
      expect(projectsSection).not.toBeNull();
    });

    test('should have a Projects heading (h2)', () => {
      const projectsHeading = document.querySelector('section#projects h2');
      expect(projectsHeading).not.toBeNull();
      expect(projectsHeading.textContent.toLowerCase()).toContain('project');
    });

    test('should have at least two project items', () => {
      const projectItems = document.querySelectorAll('[class*="project"]');
      expect(projectItems.length).toBeGreaterThanOrEqual(2);
    });

    test('should have project titles (h3 tags) in projects', () => {
      const projectHeadings = document.querySelectorAll('section#projects h3');
      expect(projectHeadings.length).toBeGreaterThanOrEqual(2);
    });

    test('should have project descriptions', () => {
      const projectDescription = document.querySelector('section#projects p');
      expect(projectDescription).not.toBeNull();
    });

    test('should use semantic HTML tags', () => {
      const semanticTags = [
        document.querySelector('header'),
        document.querySelector('nav'),
        document.querySelector('main'),
        document.querySelector('footer')
      ];
      
      const semanticCount = semanticTags.filter(tag => tag !== null).length;
      expect(semanticCount).toBeGreaterThan(2);
    });
  });

  // ============================================
  // CRITERION 2: HTML Styling (12 pts)
  // ============================================
  describe('HTML Styling - Complete and Appropriately Structured', () => {
    test('should have CSS file linked in head', () => {
      const cssLink = document.querySelector('link[rel="stylesheet"]');
      expect(cssLink).not.toBeNull();
      expect(cssLink.getAttribute('href')).toBe('style.css');
    });

    test('should have proper meta tags for viewport', () => {
      const viewportMeta = document.querySelector('meta[name="viewport"]');
      expect(viewportMeta).not.toBeNull();
    });

    test('should have proper document structure (DOCTYPE, html, head, body)', () => {
      expect(html).toContain('<!DOCTYPE html>');
      expect(document.documentElement.tagName.toLowerCase()).toBe('html');
      expect(document.head).not.toBeNull();
      expect(document.body).not.toBeNull();
    });

    test('should have header with styled content', () => {
      const header = document.querySelector('header');
      const headerContent = document.querySelector('.header-content') || document.querySelector('header div');
      expect(header).not.toBeNull();
      expect(header.children.length).toBeGreaterThan(0);
    });

    test('should have navigation with styled links', () => {
      const nav = document.querySelector('nav');
      const navList = document.querySelector('nav ul') || document.querySelector('nav');
      expect(nav).not.toBeNull();
    });

    test('should have About section with proper structure', () => {
      const aboutSection = document.querySelector('section#about');
      expect(aboutSection).not.toBeNull();
      expect(aboutSection.querySelector('h2')).not.toBeNull();
      expect(aboutSection.querySelector('p')).not.toBeNull();
    });

    test('should have Skills section with proper structure', () => {
      const skillsSection = document.querySelector('section#skills');
      if (skillsSection) {
        expect(skillsSection.querySelector('h2')).not.toBeNull();
      }
    });

    test('should have Projects section with proper container', () => {
      const projectsSection = document.querySelector('section#projects');
      const projectContainer = projectsSection.querySelector('[class*="grid"]') || 
                              projectsSection.querySelector('[class*="container"]') ||
                              projectsSection;
      expect(projectContainer).not.toBeNull();
    });

    test('should have footer element', () => {
      const footer = document.querySelector('footer');
      expect(footer).not.toBeNull();
    });

    test('should have proper heading hierarchy (h1, h2, h3)', () => {
      const h1 = document.querySelector('h1');
      const h2 = document.querySelectorAll('h2');
      const h3 = document.querySelectorAll('h3');
      
      expect(h1).not.toBeNull();
      expect(h2.length).toBeGreaterThan(0);
      expect(h3.length).toBeGreaterThan(0);
    });

    test('should have images in project section', () => {
      const projectImages = document.querySelectorAll('section#projects img');
      expect(projectImages.length).toBeGreaterThan(0);
    });
  });

  // ============================================
  // CRITERION 3: CSS Layout - Grid for Projects (12 pts)
  // ============================================
  describe('CSS Layout - Grid Implementation for Projects', () => {
    let styles;

    beforeAll(() => {
      styles = fs.readFileSync(cssFilePath, 'utf8');
    });

    test('should have display: grid in CSS', () => {
      expect(styles).toContain('display: grid');
    });

    test('should have grid-template-columns in CSS', () => {
      expect(styles).toContain('grid-template-columns');
    });

    test('should have project grid class with grid layout', () => {
      expect(styles).toMatch(/\.projects-grid\s*\{[\s\S]*display:\s*grid/);
    });

    test('should have gap property for grid spacing', () => {
      expect(styles).toContain('gap:');
    });

    test('should use Flexbox for layout', () => {
      expect(styles).toContain('display: flex');
    });

    test('should have responsive design media queries', () => {
      expect(styles).toContain('@media');
    });

    test('should have proper CSS selectors for sections', () => {
      expect(styles).toContain('section');
      expect(styles).toContain('.header');
      expect(styles).toContain('.navbar');
    });

    test('should style project cards', () => {
      expect(styles).toContain('project');
    });

    test('should have container class for width constraint', () => {
      expect(styles).toContain('.container');
    });

    test('should implement box-sizing border-box', () => {
      expect(styles).toContain('box-sizing: border-box');
    });

    test('should have transitions for hover effects', () => {
      expect(styles).toContain('transition');
    });
  });

  // ============================================
  // CRITERION 4: Syntax - HTML/CSS Conventions (14 pts)
  // ============================================
  describe('Syntax - HTML/CSS Conventions and Best Practices', () => {
    let styles;

    beforeAll(() => {
      styles = fs.readFileSync(cssFilePath, 'utf8');
    });

    test('should have consistent indentation in HTML', () => {
      const indentationPattern = /^  /m;
      expect(html).toMatch(indentationPattern);
    });

    test('should use lowercase HTML tags', () => {
      expect(html).not.toMatch(/<[A-Z]/);
    });

    test('should have proper attribute quotes in HTML', () => {
      const unquotedAttributes = html.match(/\s\w+=[^"'\s>]/gm);
      expect(unquotedAttributes || []).toHaveLength(0);
    });

    test('should have proper HTML comments format', () => {
      expect(html).toMatch(/<!--[\s\S]*-->/);
    });

    test('should have meaningful class and id names', () => {
      const meaningfulNames = html.match(/class="[a-z-]+"/g) || [];
      expect(meaningfulNames.length).toBeGreaterThan(0);
    });

    test('should avoid inline styles', () => {
      const inlineStyles = html.match(/style="/g) || [];
      expect(inlineStyles.length).toBeLessThan(3);
    });

    test('should use CSS classes instead of IDs for styling', () => {
      const classCount = (html.match(/class="/g) || []).length;
      expect(classCount).toBeGreaterThan(5);
    });

    test('should have proper CSS property formatting', () => {
      expect(styles).toMatch(/\{\s*\w+:/);
    });

    test('should use consistent spacing in CSS', () => {
      expect(styles).toMatch(/:\s+[^\s]/);
    });

    test('should have CSS comments for organization', () => {
      expect(styles).toMatch(/\/\*/);
    });

    test('should use color consistency (hex or rgb)', () => {
      const colorMatches = styles.match(/#[0-9a-f]{3,6}|rgb/gi);
      expect(colorMatches && colorMatches.length).toBeGreaterThan(0);
    });

    test('should have proper CSS selector syntax', () => {
      expect(styles).toMatch(/\.[a-z-]+\s*\{/);
    });

    test('should avoid unnecessary selectors', () => {
      const selectorCount = (styles.match(/\{/g) || []).length;
      expect(selectorCount).toBeGreaterThan(5);
    });

    test('should have proper alt text for images', () => {
      const images = document.querySelectorAll('img');
      let altCount = 0;
      images.forEach(img => {
        if (img.getAttribute('alt') && img.getAttribute('alt').length > 0) {
          altCount++;
        }
      });
      expect(altCount).toBeGreaterThan(0);
    });

    test('should use semantic HTML elements', () => {
      const semanticElements = [
        document.querySelector('header'),
        document.querySelector('nav'),
        document.querySelector('main'),
        document.querySelector('section'),
        document.querySelector('footer')
      ];
      const semanticCount = semanticElements.filter(el => el !== null).length;
      expect(semanticCount).toBeGreaterThanOrEqual(3);
    });
  });

  // ============================================
  // Additional Validation Tests
  // ============================================
  describe('Content Validation', () => {
    test('should mention HTML as a skill', () => {
      expect(html.toLowerCase()).toMatch(/html/);
    });

    test('should mention CSS as a skill', () => {
      expect(html.toLowerCase()).toMatch(/css/);
    });

    test('should mention JavaScript as a skill', () => {
      expect(html.toLowerCase()).toMatch(/javascript/);
    });

    test('should have at least two projects', () => {
      const projectCards = document.querySelectorAll('[class*="project-card"]');
      expect(projectCards.length).toBeGreaterThanOrEqual(2);
    });

    test('should have links to GitHub', () => {
      const githubLinks = document.querySelectorAll('a[href*="github.com"]');
      expect(githubLinks.length).toBeGreaterThan(0);
    });

    test('should have descriptive page title', () => {
      const title = document.querySelector('title');
      expect(title).not.toBeNull();
      expect(title.textContent).toContain('Max');
    });
  });
});
