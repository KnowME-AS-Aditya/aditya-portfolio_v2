import React from 'react';
import styled from 'styled-components';

const socials = [
  { href: 'https://github.com/KnowME-AS-Aditya', label: 'GitHub', icon: 'github' },
  { href: 'https://www.linkedin.com/in/aditya-ranjan-sahoo-277722259/', label: 'LinkedIn', icon: 'linkedin' },
  { href: 'https://leetcode.com/u/CS_19030/', label: 'LeetCode', icon: 'leetcode' },
  { href: 'https://www.hackerrank.com/profile/LastRhawk9030', label: 'HackerRank', icon: 'hackerrank' },
  { href: 'https://instagram.com/aditya_rs004', label: 'Instagram', icon: 'instagram' },
];

const Wrapper = styled.div`
  position: fixed;
  left: 40px;
  bottom: 10px;
  width: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 90;

  @media (max-width: 1024px) {
    display: none;
  }
`;

const List = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;

  &:after {
    content: '';
    display: block;
    width: 1px;
    height: 180px;
    margin-top: 20px;
    background-color: rgba(51, 51, 51, 0.2); /* Darker, higher contrast line */
    opacity: 0.8;
  }

  li {
    margin: 0;
  }

  li a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 10px;
    color: var(--text-color, #333333); /* Stronger contrast for icons */
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), color 0.3s ease;
    position: relative;
  }

  li a:hover,
  li a:focus {
    transform: translateY(-3px);
    color: #FF6B00;
  }

  li a svg {
    width: 20px;
    height: 20px;
    fill: currentColor;
    transition: filter 0.3s ease;
  }

  li a:hover svg,
  li a:focus svg {
    filter: drop-shadow(0 0 8px rgba(255, 107, 0, 0.4));
  }
`;

const Icon = ({ name }: { name: string }) => {
  switch (name) {
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
        </svg>
      );
    
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      );
    
    case 'leetcode':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/>
        </svg>
      );
    
    case 'hackerrank':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 0c1.285 0 9.75 4.478 10.348 6.043.598 1.564.598 10.349 0 11.913C21.75 19.522 13.285 24 12 24s-9.75-4.478-10.348-6.043c-.598-1.564-.598-10.349 0-11.913C2.25 4.478 10.715 0 12 0zm2.866 6.815c-1.849-.636-3.885-.636-5.733 0-.897.309-1.153.897-1.153 1.794v6.784c0 .897.256 1.485 1.153 1.794 1.848.637 3.884.637 5.733 0 .897-.309 1.153-.897 1.153-1.794V8.609c0-.897-.256-1.485-1.153-1.794zm-.952 3.338c.128 0 .231.104.231.232v2.23c0 .128-.103.232-.231.232h-3.847c-.128 0-.231-.104-.231-.232v-2.23c0-.128.103-.232.231-.232h3.847z"/>
        </svg>
      );
    
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
        </svg>
      );
    
    default:
      return null;
  }
};

const SocialBar: React.FC = () => (
  <Wrapper aria-label="Social links">
    <List>
      {socials.map(s => (
        <li key={s.label}>
          <a 
            href={s.href} 
            aria-label={s.label} 
            target="_blank" 
            rel="noopener noreferrer"
          >
            <Icon name={s.icon} />
          </a>
        </li>
      ))}
    </List>
  </Wrapper>
);

export default SocialBar;