// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders metadatastorageapi title', () => {
    render(<App />);
    const titleElement = screen.getByText(/metadatastorageapi/i);
    expect(titleElement).toBeInTheDocument();
});
