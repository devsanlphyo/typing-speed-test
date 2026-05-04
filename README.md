# Frontend Mentor - Typing Speed Test solution

This is a solution to the [Typing Speed Test challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/typing-speed-test). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page
- Start a test by clicking the start button or by clicking the passage and typing
- Select a difficulty level (Easy, Medium, Hard) for passages of varying complexity
- Switch between "Timed (60s)" mode and "Passage" mode (timer counts up, no limit)
- Restart at any time to get a new random passage from the selected difficulty
- See real-time WPM, accuracy, and time stats while typing
- See visual feedback showing correct characters (green), errors (red/underlined), and cursor position
- Correct mistakes with backspace (original errors still count against accuracy)
- View results showing WPM, accuracy, and characters (correct/incorrect) after completing a test
- See a "Baseline Established!" message on their first test, setting their personal best
- See a "High Score Smashed!" celebration with confetti when beating their personal best
- Have their personal best persist across sessions via localStorage

### Screenshot

![](./screenshot.jpg)

### Links

- Solution URL: [https://github.com/devsanlphyo/typing-speed-test](https://github.com/devsanlphyo/typing-speed-test)
- Live Site URL: [https://devsanlphyo.github.io/typing-speed-test/](https://devsanlphyo.github.io/typing-speed-test/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- [React](https://reactjs.org/) - JS library
- [Vite](https://vitejs.dev/) - Frontend Tooling
- [Tailwind CSS](https://tailwindcss.com/) - For styles

### What I learned

I learned how to manage complex application state using a custom React hook (`useTypingTest`). This hook handles the passage selection, timer logic, typing feedback, and WPM/Accuracy calculations in a clean, reusable way.

```javascript
// Custom hook for typing logic
export function useTypingTest() {
  const [typedText, setTypedText] = useState('');
  // ... state management ...
  
  const handleKeyDown = useCallback((e) => {
    // ... input handling logic ...
  }, [status, mode, typedText.length, passageText.length]);

  return { /* ... state and handlers ... */ };
}
```

I also gained experience using Tailwind CSS v4's new `@theme` configuration for implementing a design system directly in CSS.

### Continued development

I'd like to further explore performance optimizations for large text passages in React, perhaps using windowing techniques if the passages were significantly longer.

### Useful resources

- [React Hooks Documentation](https://reactjs.org/docs/hooks-intro.html) - Essential for understanding how to build the custom logic.
- [Tailwind CSS Documentation](https://tailwindcss.com/docs) - Helped with the modern UI styling.

### AI Collaboration

I used Antigravity to help me scaffold the project, organize the assets, and build the React components. It was particularly helpful in translating the static design requirements into a functional React application with complex state management.

## Author

- Website - [devsanlphyo](https://github.com/devsanlphyo)
- Frontend Mentor - [@devsanlphyo](https://www.frontendmentor.io/profile/devsanlphyo)
- Twitter - [@devsanlphyo](https://www.twitter.com/devsanlphyo)

## Acknowledgments

Thanks to Frontend Mentor for the great challenge!
