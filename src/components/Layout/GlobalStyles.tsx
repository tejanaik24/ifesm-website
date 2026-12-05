import { createGlobalStyle } from 'styled-components';

const styled = { createGlobalStyle };

export const GlobalStyles = styled.createGlobalStyle`
  :root {
    --Background: #f5eee5;
    --surface: #fbf6ef;
    --white: #271c18;
    --light-gray: #5d504b;
    --link-color: #5d504b;
    --green: #c31820;
    --emerald: #9c1519;
    --line: #d4c4b8;
    --display-size: clamp(2.15rem, 4.5vw, 4.3rem);
    --section-space: clamp(3.15rem, 7.2vw, 7rem);
    --content-width: min(90%, 80rem);
  }

  * {
    box-sizing: border-box;
    padding: 0;
    margin: 0;
    -webkit-font-smoothing: antialiased;
  }

  html,
  body {
    max-width: 100vw;
    overflow-x: hidden; /* fallback for Safari < 16 */
    overflow-x: clip; /* unlike hidden, keeps position: sticky working */
    font-family: var(--font-sans), sans-serif;
    background-color: var(--Background);
    color: var(--white);

    &::-webkit-scrollbar {
      width: 0.5rem;
      border-radius: 0.5rem;
      &-thumb {
        background: var(--link-color);
        border-radius: 0.5rem;
      }

      &-track {
        background: var(--Background);
      }
    }
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  :focus-visible {
    outline: 2px solid #bc302e;
    outline-offset: 4px;
  }

  main :is(h1, h2) {
    letter-spacing: -.045em;
    text-wrap: balance;
  }

  .home {
    --Background: #F5F1E8;
    --surface: #fcf8ef;
    background: var(--Background);
    display: flow-root;
  }

  @media (prefers-reduced-motion: no-preference) {
    @supports (animation-timeline: view()) {
      .home .depth-photo {
        animation: home-photo-depth linear both;
        animation-timeline: view();
        animation-range: entry 0% cover 45%;
      }
    }
    @keyframes home-photo-depth {
      from { transform: perspective(900px) rotateX(7deg) scale(.965); }
      to { transform: perspective(900px) rotateX(0) scale(1); }
    }
  }

  a, button, input, select, textarea, summary { -webkit-tap-highlight-color: #c3182033; }
  :is(input, select, textarea, button) { font-family: inherit; }
  main [id] { scroll-margin-top: 1.1rem; }
  .apps-back { width: var(--content-width); margin: 1rem auto 0; color: var(--emerald); }
  .apps-back a { display: inline-flex; min-height: 44px; align-items: center; font-weight: 700; }
  .apps-back a:hover { text-decoration: underline; }

  .accent {
    font-family: var(--font-accent), serif;
    font-style: italic;
    font-weight: 500;
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }

  .parallax {
    overflow: hidden;
    margin: 0;
    white-space: nowrap;
    display: flex;
    flex-wrap: nowrap;
  }

  .parallax .scroller {
    display: flex;
    white-space: nowrap;
    display: flex;
    flex-wrap: nowrap;
  }

  .scroller span {
    display: block;
    margin-right: 5rem;
  }

`;
