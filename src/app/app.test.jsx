import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderApp } from '@/test/renderApp';

describe('home page', () => {
  it('shows the name and the featured projects', () => {
    renderApp('/');
    expect(screen.getByRole('heading', { level: 1, name: 'Suprakash Ballav' })).toBeInTheDocument();
    ['OpenAisle', 'Relay', 'FormForge'].forEach((title) =>
      expect(screen.getByRole('heading', { level: 3, name: title })).toBeInTheDocument(),
    );
  });

  it('filters the More projects grid and keeps the filter in the URL', async () => {
    const user = userEvent.setup();
    const { router } = renderApp('/');
    const filters = screen.getByRole('group', { name: 'Filter projects' });

    await user.click(within(filters).getByRole('button', { name: 'Frontend' }));

    expect(within(filters).getByRole('button', { name: 'Frontend' })).toHaveAttribute('aria-pressed', 'true');
    expect(router.state.location.search).toBe('?type=frontend');
    expect(screen.getByRole('heading', { level: 4, name: 'SlabWise' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 4, name: 'RxVerify' })).not.toBeInTheDocument();
  });

  it('ignores an unknown filter in the URL', () => {
    renderApp('/?type=backend');
    expect(screen.getByRole('button', { name: 'All' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('has a skip link and a main landmark', () => {
    renderApp('/');
    expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute('href', '#main');
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main');
  });
});

describe('theme toggle', () => {
  it('switches the theme and remembers it', async () => {
    const user = userEvent.setup();
    document.documentElement.dataset.theme = 'light';
    renderApp('/');

    await user.click(screen.getByRole('button', { name: 'Switch to dark theme' }));

    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem('theme')).toBe('dark');
    expect(screen.getByRole('button', { name: 'Switch to light theme' })).toBeInTheDocument();
  });
});

describe('case studies', () => {
  it('renders a case study page', async () => {
    renderApp('/projects/relay');
    expect(await screen.findByRole('heading', { level: 1, name: 'Relay' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /a hard problem/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /next/i })).toHaveAttribute('href', '/projects/formforge');
  });

  it('shows the 404 page for an unknown project or path', async () => {
    renderApp('/projects/not-a-project');
    expect(await screen.findByRole('heading', { name: "This page doesn't exist" })).toBeInTheDocument();
  });
});
